const express = require("express")
const { getDB } = require("../db")
const auth = require("../middleware/authMiddleware")

const router = express.Router()

// Start or Get chat (Buyer ↔ Seller)
router.post("/start/:sellerId", auth, async (req, res) => {
  const db = getDB()
  const buyerId = req.user.id
  const sellerId = req.params.sellerId

  let chat = await db.collection("chats").findOne({
    buyerId,
    sellerId
  })
  router.get("/messages/:chatId", auth, async (req, res) => {
  const db = getDB()
  const messages = await db.collection("messages")
    .find({ chatId: req.params.chatId })
    .sort({ createdAt: 1 })
    .toArray()

  res.json(messages)
})
  if (!chat) {
    const result = await db.collection("chats").insertOne({
      buyerId,
      sellerId,
      createdAt: new Date()
    })

    chat = {
      _id: result.insertedId,
      buyerId,
      sellerId
    }
  }

  res.json(chat)
})

module.exports = router
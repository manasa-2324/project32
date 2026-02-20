const express = require("express")
const multer = require("multer")
const { getDB } = require("../db")
const auth = require("../middleware/authMiddleware")
const { ObjectId } = require("mongodb")

const router = express.Router()

// Multer config
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname)
  }
})

const upload = multer({ storage })

// Get all items
// Sell item
router.post("/", auth, upload.array("images", 5), async (req, res) => {
  const db = getDB()
  const { name, price, description } = req.body

  const imageFiles = req.files ? req.files.map(file => file.filename) : []

  // 🔥 Get seller details from users collection
  const user = await db.collection("users").findOne({
    _id: new ObjectId(req.user.id)
  })

  await db.collection("items").insertOne({
    name,
    price: Number(price),
    description,
    images: imageFiles,
    status: "Unsold",
    seller: req.user.id,
    sellerName: user.name,
    sellerEmail: user.email,
    sellerPhone: user.phone,
    favorites: []
  })

  res.json({ message: "Item added" })
})

// Mark Sold
router.put("/sold/:id", async (req, res) => {
  const db = getDB()

  await db.collection("items").updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: { status: "Sold" } }
  )

  res.json({ message: "Marked Sold" })
})

// Toggle Favorite
router.put("/favorite/:id", auth, async (req, res) => {
  const db = getDB()
  const item = await db.collection("items").findOne({
    _id: new ObjectId(req.params.id)
  })

  const userId = req.user.id

  if (item.favorites.includes(userId)) {
    await db.collection("items").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $pull: { favorites: userId } }
    )
  } else {
    await db.collection("items").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $push: { favorites: userId } }
    )
  }

  res.json({ message: "Updated favorite" })
})
// =============================
// Dashboard - Show Other Users Products
// =============================
router.get("/others", auth, async (req, res) => {
  const db = getDB()

  const items = await db.collection("items")
    .find({ user: { $ne: new ObjectId(req.user.id) } })
    .toArray()

  res.json(items)
})
router.get("/test", (req, res) => {
  res.json({ message: "Items route working" })
})

// =============================
// My Listings - Show My Products
// =============================
router.get("/my", auth, async (req, res) => {
  const db = getDB()

  const items = await db.collection("items")
    .find({ user: new ObjectId(req.user.id) })
    .toArray()

  res.json(items)
})
module.exports = router;

const express = require("express")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { getDB } = require("../db")

const router = express.Router()

// Register
router.post("/register", async (req, res) => {
  const db = getDB()
  const { name, email, phone, password } = req.body

  const pattern = /^[a-zA-Z0-9]{10}@gnits\.ac\.in$/
  if (!pattern.test(email)) {
    return res.status(400).json({ message: "Use GNITS email" })
  }

  const existing = await db.collection("users").findOne({ email })
  if (existing) return res.status(400).json({ message: "User exists" })

  const hashed = await bcrypt.hash(password, 10)

  await db.collection("users").insertOne({
    name,
    email,
    phone,
    password: hashed
  })

  res.json({ message: "Registered Successfully" })
})

// Login
router.post("/login", async (req, res) => {
  const db = getDB()
  const { email, password } = req.body

  const user = await db.collection("users").findOne({ email })
  if (!user) return res.status(400).json({ message: "User not found" })

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return res.status(400).json({ message: "Wrong password" })

  const token = jwt.sign({ id: user._id }, "secretkey")

  res.json({ token, user })
})

module.exports = router

const mongoose = require("mongoose")

const itemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String,
  status: { type: String, default: "Unsold" },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
})

module.exports = mongoose.model("Item", itemSchema)

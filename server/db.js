const { MongoClient } = require("mongodb")

const url = "mongodb+srv://student:nani1234@cluster0.2wyh3um.mongodb.net/?appName=Cluster0"
const client = new MongoClient(url)

let db

async function connectDB() {
  await client.connect()
  db = client.db("gnits_marketplace")
  console.log("MongoDB Connected")
}

function getDB() {
  return db
}

module.exports = { connectDB, getDB }

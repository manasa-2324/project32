const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const { connectDB, getDB } = require("./db");

const authRoutes = require("./routes/auth");
const itemRoutes = require("./routes/items");
const chatRoutes = require("./routes/chat");

const app = express();
const server = http.createServer(app);

// 🔥 Create Socket.IO server
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Vite frontend
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/chat", chatRoutes);

// 🔥 Store online users
const onlineUsers = {};

// 🔥 SOCKET LOGIC
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Register user when connected
  socket.on("register", (userId) => {
    onlineUsers[userId] = socket.id;
  });

  // Join chat room
  socket.on("join_chat", (chatId) => {
    socket.join(chatId);
  });

  // Send message
  socket.on("send_message", async (data) => {
    try {
      const db = getDB();

      const message = {
        chatId: data.chatId,
        senderId: data.senderId,
        text: data.text,
        createdAt: new Date(),
        seen: false
      };

      // Save message in DB
      await db.collection("messages").insertOne(message);

      // Emit message to chat room
      io.to(data.chatId).emit("receive_message", message);

      // 🔔 Send notification if receiver online
      const receiverSocket = onlineUsers[data.receiverId];
      if (receiverSocket) {
        io.to(receiverSocket).emit("new_notification");
      }

    } catch (error) {
      console.error("Socket Error:", error);
    }
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);

    for (let userId in onlineUsers) {
      if (onlineUsers[userId] === socket.id) {
        delete onlineUsers[userId];
      }
    }
  });
});

// 🔥 Connect DB and Start Server
connectDB().then(() => {
  server.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
  });
});
require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const socketHandler = require("./socket/socket");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const messageRoutes = require("./routes/messageRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);

// Connect DB
connectDB();

// Create server
const server = http.createServer(app);

// Socket setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// 🔥 THIS LINE WAS MISSING
socketHandler(io);

// Start server
server.listen(5000, () => {
  console.log("Server running on port 5000");
});
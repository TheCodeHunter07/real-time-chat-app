const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { sendMessage, getMessages } = require("../controllers/messageController");

// 📩 Send message
router.post("/", protect, sendMessage);

// 📜 Get chat between 2 users (ONLY THIS ROUTE)
router.get("/:senderId/:receiverId", protect, getMessages);

module.exports = router;
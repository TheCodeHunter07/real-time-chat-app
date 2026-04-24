const Message = require("../models/Message");

// 📩 Send Message
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, message } = req.body;

    // 🔍 Validate input
    if (!receiverId || !message) {
      return res.status(400).json({ error: "receiverId and message are required" });
    }

    const newMessage = await Message.create({
      senderId: req.user.userId, // comes from auth middleware
      receiverId,
      message,
    });

    res.status(201).json(newMessage);

  } catch (error) {
    console.error("Send Message Error:", error);
    res.status(500).json({ error: error.message });
  }
};


// 📜 Get Chat Between Two Users
exports.getMessages = async (req, res) => {
  try {
    const { senderId, receiverId } = req.params;

    // 🔍 Validate params
    if (!senderId || !receiverId) {
      return res.status(400).json({ error: "senderId and receiverId are required" });
    }

    const messages = await Message.find({
      $or: [
        { senderId: senderId, receiverId: receiverId },
        { senderId: receiverId, receiverId: senderId },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);

  } catch (error) {
    console.error("Get Messages Error:", error);
    res.status(500).json({ error: error.message });
  }
};
const Message = require("../models/Message");

let users = {};

const socketHandler = (io) => {
  io.on("connection", (socket) => {
    console.log("🟢 User connected:", socket.id);

    socket.onAny((event, ...args) => {
  console.log("📡 EVENT RECEIVED:", event, args);
});

    // ✅ Register user
    socket.on("register", (userId) => {
      const id = String(userId);

      if (!users[id]) {
        users[id] = new Set(); // 🔥 better than array
      }

      users[id].add(socket.id);

      console.log("✅ REGISTER:", id);
      console.log("👥 USERS:", users);
    });

    // ✅ Send message
    socket.on("sendMessage", async ({ senderId, receiverId, message }) => {
      try {
        const sender = String(senderId);
        const receiver = String(receiverId);

        console.log("📤 SEND EVENT");
        console.log("Sender:", sender);
        console.log("Receiver:", receiver);
        console.log("Users map:", users);

        // 1. Save to DB
        const newMessage = await Message.create({
          senderId,
          receiverId,
          message,
        });

        // 2. Send to receiver
        if (users[receiver] && users[receiver].size > 0) {
          users[receiver].forEach((socketId) => {
            io.to(socketId).emit("receiveMessage", newMessage);
          });

          console.log("✅ Delivered to receiver");
        } else {
          console.log("❌ Receiver NOT FOUND or NOT REGISTERED");
        }

        // 3. Send back to sender
        if (users[sender]) {
          users[sender].forEach((socketId) => {
            io.to(socketId).emit("receiveMessage", newMessage);
          });

          console.log("✅ Delivered back to sender");
        }

      } catch (error) {
        console.error("❌ Socket Error:", error.message);
      }
    });

    // ✅ Disconnect
    socket.on("disconnect", () => {
      console.log("🔴 User disconnected:", socket.id);

      for (let userId in users) {
        users[userId].delete(socket.id);

        if (users[userId].size === 0) {
          delete users[userId];
        }
      }

      console.log("👥 USERS AFTER DISCONNECT:", users);
    });
  });
};

module.exports = socketHandler;
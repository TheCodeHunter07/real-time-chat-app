const { io } = require("socket.io-client");

const user1Id = "69cbcd5e195187820e88a48b";
const user2Id = "69ca3720de343fde7ba0c5e1";

const user1 = io("http://localhost:5000");
const user2 = io("http://localhost:5000");

let user1Ready = false;
let user2Ready = false;

// ✅ User1
user1.on("connect", () => {
  console.log("User1 connected:", user1.id);
  user1.emit("register", user1Id);
});

// ✅ User2
user2.on("connect", () => {
  console.log("User2 connected:", user2.id);
  user2.emit("register", user2Id);
});

// ✅ CONFIRM registration (simulate delay)
setTimeout(() => {
  user1Ready = true;
  user2Ready = true;

  console.log("Both users registered ✅");

  // 🔥 Send message AFTER BOTH READY
  console.log("User1 sending message...");

  user1.emit("sendMessage", {
    senderId: user1Id,
    receiverId: user2Id,
    message: "Hello from User1 🚀",
  });

  // 🔥 Reply AFTER FIRST MESSAGE
  setTimeout(() => {
    console.log("User2 replying...");

    user2.emit("sendMessage", {
      senderId: user2Id,
      receiverId: user1Id,
      message: "Reply from User2 💬",
    });
  }, 2000);

}, 3000);

// 📩 Receive (User2)
user2.on("receiveMessage", (msg) => {
  console.log("📩 User2 received:", msg.message);
});

// 📩 Receive (User1)
user1.on("receiveMessage", (msg) => {
  console.log("📩 User1 received:", msg.message);
});
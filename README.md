# 💬 Real-Time Chat Application

A full-stack real-time chat application that enables users to communicate instantly using WebSockets.

---

## 🚀 Features

- ⚡ Real-time messaging using Socket.io  
- 🔐 User authentication (Login/Register)  
- 👥 Multi-user chat support  
- 💾 Persistent message storage (MongoDB)  
- 📱 Responsive UI (React.js)  

---

## 🛠️ Tech Stack

**Frontend**
- React.js  
- CSS  

**Backend**
- Node.js  
- Express.js  

**Real-Time Communication**
- Socket.io  

**Database**
- MongoDB  

---

## 📂 Project Structure


CHAT-APP/
│
├── client/ # React frontend
├── server/ # Node.js backend
├── README.md


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/real-time-chat-app.git
cd real-time-chat-app
2️⃣ Setup Backend
cd server
npm install
npm start
3️⃣ Setup Frontend
cd client
npm install
npm start
🔐 Environment Variables

Create a .env file in the server folder:

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

🎯 Future Improvements
Typing indicators
Online/offline user status
Group chat functionality
UI/UX enhancements
import { useEffect, useState, useRef } from "react";
import socket from "../socket";
import axios from "axios";

function Chat({ user, onLogout }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [receiverId, setReceiverId] = useState("");
  const [users, setUsers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  const chatEndRef = useRef();
  const token = localStorage.getItem("token");

  // ✅ FORCE FETCH (MAIN FIX 🔥)
  useEffect(() => {
    if (!token) return;

    const fetchAll = async () => {
      try {
        console.log("TOKEN:", token);

        const usersRes = await axios.get(
          "http://localhost:5000/api/users",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const contactsRes = await axios.get(
          "http://localhost:5000/api/users/contacts",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        console.log("Users:", usersRes.data);
        console.log("Contacts:", contactsRes.data);

        setUsers(usersRes.data);
        setContacts(contactsRes.data);

      } catch (err) {
        console.error("Fetch error:", err.response?.data || err);
      }
    };

    fetchAll();
  }, [token]);

  // ✅ Add contact
  const addContact = async (id) => {
    try {
      await axios.post(
        "http://localhost:5000/api/users/add",
        { contactId: id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // refresh contacts
      const res = await axios.get(
        "http://localhost:5000/api/users/contacts",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setContacts(res.data);

    } catch (err) {
      console.error("Add contact error:", err.response?.data || err);
    }
  };

  // ✅ Register socket
  useEffect(() => {
    if (!user?._id) return;
    socket.emit("register", user._id);
  }, [user]);

  // ✅ Load messages
  useEffect(() => {
    if (!receiverId || !user?._id || !token) return;

    const loadMessages = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/messages/${user._id}/${receiverId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setMessages(res.data);

      } catch (err) {
        console.error("Load messages error:", err.response?.data || err);
      }
    };

    loadMessages();
  }, [receiverId, user?._id, token]);

  // ✅ Receive real-time messages
  useEffect(() => {
    socket.off("receiveMessage");

    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  // ✅ Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Send message
  const sendMessage = () => {
    if (!message || !receiverId) return;

    socket.emit("sendMessage", {
      senderId: user._id,
      receiverId,
      message,
    });

    setMessage("");
  };

  const selectedUser = contacts.find((u) => u._id === receiverId);

  // ✅ FIXED FILTER
  const filteredUsers = users
    .filter(
      (u) =>
        !contacts.some(
          (c) => c._id.toString() === u._id.toString()
        )
    )
    .filter((u) =>
      u.username.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div style={{ display: "flex", height: "100vh" }}>

      {/* LEFT PANEL */}
      <div style={{ width: "30%", padding: "10px", borderRight: "1px solid #ccc" }}>
        <h3>👤 {user?.username}</h3>

        {/* CONTACTS */}
        <h4>Chats</h4>
        {contacts.length === 0 ? (
          <p>No contacts yet</p>
        ) : (
          contacts.map((u) => (
            <div
              key={u._id}
              onClick={() => setReceiverId(u._id)}
              style={{
                padding: "8px",
                cursor: "pointer",
                background: receiverId === u._id ? "#ddd" : ""
              }}
            >
              {u.username}
            </div>
          ))
        )}

        <hr />

        {/* SEARCH */}
        <input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: "100%", marginBottom: "10px" }}
        />

        {/* USERS */}
        <h4>Find Users</h4>
        {filteredUsers.length === 0 ? (
          <p>No users found</p>
        ) : (
          filteredUsers.map((u) => (
            <div key={u._id} style={{ padding: "8px" }}>
              {u.username}
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => addContact(u._id)}
              >
                Add
              </button>
            </div>
          ))
        )}
      </div>

      {/* RIGHT PANEL */}
      <div style={{ width: "70%", display: "flex", flexDirection: "column" }}>

        <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
          <h3>{selectedUser ? selectedUser.username : "Select Chat"}</h3>
          <button onClick={onLogout}>Logout</button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
          {messages.map((msg, i) => (
            <div key={i}>
              <b>{msg.senderId === user._id ? "Me" : "Them"}:</b> {msg.message}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div style={{ display: "flex", padding: "10px" }}>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{ flex: 1 }}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default Chat;
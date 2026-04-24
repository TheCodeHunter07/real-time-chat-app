const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getAllUsers,
  addContact,
  getContacts,
} = require("../controllers/userController");

// 📥 Get all users (suggestions)
router.get("/", protect, getAllUsers);

// ➕ Add contact
router.post("/add", protect, addContact);

// 📥 Get contacts (chat list)
router.get("/contacts", protect, getContacts);

module.exports = router;
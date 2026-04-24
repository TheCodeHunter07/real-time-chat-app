const User = require("../models/User");

// 📥 Get all users (for suggestions)
exports.getAllUsers = async (req, res) => {
  try {
    const currentUserId = req.user.userId;

    const users = await User.find({
      _id: { $ne: currentUserId },
    }).select("_id username email");

    console.log("All users fetched:", users); // ✅ DEBUG

    res.json(users);

  } catch (error) {
    console.error("Get Users Error:", error);
    res.status(500).json({ error: error.message });
  }
};


// ➕ Add user to contacts
exports.addContact = async (req, res) => {
  try {
    const { contactId } = req.body;
    const currentUserId = req.user.userId;

    // ❌ Validation
    if (!contactId) {
      return res.status(400).json({ error: "contactId is required" });
    }

    if (contactId === currentUserId) {
      return res.status(400).json({ error: "Cannot add yourself" });
    }

    const user = await User.findById(currentUserId);

    // ✅ Fix ObjectId comparison
    const alreadyAdded = user.contacts.some(
      (id) => id.toString() === contactId
    );

    if (!alreadyAdded) {
      user.contacts.push(contactId);
      await user.save();
    }

    console.log("Contact added:", contactId); // ✅ DEBUG

    res.json({ message: "User added to contacts" });

  } catch (error) {
    console.error("Add Contact Error:", error);
    res.status(500).json({ error: error.message });
  }
};


// 📥 Get only contacts (for chat list)
exports.getContacts = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .populate("contacts", "_id username email");

    console.log("Contacts fetched:", user.contacts); // ✅ DEBUG

    res.json(user.contacts);

  } catch (error) {
    console.error("Get Contacts Error:", error);
    res.status(500).json({ error: error.message });
  }
};
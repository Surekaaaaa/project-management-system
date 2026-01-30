const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, role, title } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role || "user",
      title: title || ""
    });

    res.json({ message: "User created successfully", user: { ...user.toObject(), password: undefined } });
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    // Only get users that are not deleted
    const users = await User.find({ isDeleted: { $ne: true } }).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { name, email, title, role, isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, title, role, isActive },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Error updating user", error: error.message });
  }
};

// Soft delete - moves to trash
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true, deletedAt: new Date() },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User moved to trash successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error: error.message });
  }
};

// Get deleted users (for trash)
exports.getDeletedUsers = async (req, res) => {
  try {
    const users = await User.find({ isDeleted: true }).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching deleted users", error: error.message });
  }
};

// Restore user from trash
exports.restoreUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isDeleted: false, deletedAt: null },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User restored successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Error restoring user", error: error.message });
  }
};

// Permanently delete user
exports.permanentDeleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User permanently deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error permanently deleting user", error: error.message });
  }
};

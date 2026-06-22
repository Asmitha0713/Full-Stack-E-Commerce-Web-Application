const User = require("../models/User");
const Book = require("../models/Book");
const Request = require("../models/Request");


const getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalBooks, totalRequests, accepted, rejected, pending, bannedUsers] = await Promise.all([
      User.countDocuments({ role: "user" }),
      Book.countDocuments(),
      Request.countDocuments(),
      Request.countDocuments({ status: "accepted" }),
      Request.countDocuments({ status: "rejected" }),
      Request.countDocuments({ status: "pending" }),
      User.countDocuments({ isBanned: true }),
    ]);

    res.status(200).json({
      success: true,
      stats: { totalUsers, totalBooks, totalRequests, accepted, rejected, pending, bannedUsers },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to load dashboard stats.", error: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password").sort({ createdAt: -1 });
    res.status(200).json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch users.", error: error.message });
  }
};


const toggleBanUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found." });
    }
    user.isBanned = !user.isBanned;
    await user.save();
    res.status(200).json({
      success: true,
      message: user.isBanned ? "User banned." : "User unbanned.",
      user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update user.", error: error.message });
  }
};

module.exports = { getDashboardStats, getAllUsers, toggleBanUser };

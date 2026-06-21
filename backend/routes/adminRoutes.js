const express = require("express");
const router = express.Router();
const { getDashboardStats, getAllUsers, toggleBanUser } = require("../controllers/adminController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

router.use(protect, isAdmin);

router.get("/stats", getDashboardStats);
router.get("/users", getAllUsers);
router.put("/users/:id/ban", toggleBanUser);

module.exports = router;

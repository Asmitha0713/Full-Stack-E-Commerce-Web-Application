const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getProfile } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const { registerRules, loginRules } = require("../middleware/validators");

router.post("/register", registerRules, registerUser);
router.post("/login", loginRules, loginUser);
router.get("/me", protect, getProfile);

module.exports = router;

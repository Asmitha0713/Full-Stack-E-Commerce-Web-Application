const express = require("express");
const router = express.Router();
const {
  createRequest,
  getMyRequests,
  getAllRequests,
  updateRequestStatus,
} = require("../controllers/requestController");
const { protect, isAdmin } = require("../middleware/authMiddleware");
const { requestRules } = require("../middleware/validators");

router.post("/", protect, requestRules, createRequest);
router.get("/my", protect, getMyRequests);

router.get("/", protect, isAdmin, getAllRequests);
router.put("/:id/status", protect, isAdmin, updateRequestStatus);

module.exports = router;



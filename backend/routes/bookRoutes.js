const express = require("express");
const router = express.Router();
const { getBooks, getBookById, createBook, updateBook, deleteBook } = require("../controllers/bookController");
const { protect, isAdmin } = require("../middleware/authMiddleware");
const { bookRules } = require("../middleware/validators");

// Public routes — anyone can browse books, even without logging in.
router.get("/", getBooks);
router.get("/:id", getBookById);

// Admin-only routes — must be logged in AND have role "admin".
router.post("/", protect, isAdmin, bookRules, createBook);
router.put("/:id", protect, isAdmin, bookRules, updateBook);
router.delete("/:id", protect, isAdmin, deleteBook);

module.exports = router;

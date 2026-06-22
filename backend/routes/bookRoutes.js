const express = require("express");
const router = express.Router();
const { getBooks, getBookById, createBook, updateBook, deleteBook } = require("../controllers/bookController");
const { protect, isAdmin } = require("../middleware/authMiddleware");
const { bookRules } = require("../middleware/validators");

router.get("/", getBooks);
router.get("/:id", getBookById);


router.post("/", protect, isAdmin, bookRules, createBook);
router.put("/:id", protect, isAdmin, bookRules, updateBook);
router.delete("/:id", protect, isAdmin, deleteBook);

module.exports = router;

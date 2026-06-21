const Book = require("../models/Book");

// GET /api/books
// Supports search, category filter, price filter, and pagination via query params:
// /api/books?keyword=harry&category=Fiction&minPrice=100&maxPrice=2000&page=1&limit=8
const getBooks = async (req, res) => {
  try {
    const { keyword, category, minPrice, maxPrice, page = 1, limit = 8 } = req.query;

    const filter = {};

    if (keyword) {
      // Case-insensitive search across title and author.
      filter.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { author: { $regex: keyword, $options: "i" } },
      ];
    }

    if (category && category !== "All") {
      filter.category = category;
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const pageNum = Number(page);
    const limitNum = Number(limit);

    const total = await Book.countDocuments(filter);
    const books = await Book.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      books,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
      totalBooks: total,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch books.", error: error.message });
  }
};

// GET /api/books/:id
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found." });
    }
    res.status(200).json({ success: true, book });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch book.", error: error.message });
  }
};

// POST /api/books  (admin only)
const createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, message: "Book added successfully.", book });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to add book.", error: error.message });
  }
};

// PUT /api/books/:id  (admin only)
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found." });
    }
    res.status(200).json({ success: true, message: "Book updated successfully.", book });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update book.", error: error.message });
  }
};

// DELETE /api/books/:id  (admin only)
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found." });
    }
    res.status(200).json({ success: true, message: "Book deleted successfully." });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to delete book.", error: error.message });
  }
};

module.exports = { getBooks, getBookById, createBook, updateBook, deleteBook };

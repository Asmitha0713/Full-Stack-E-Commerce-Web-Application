const WishlistItem = require("../models/WishlistItem");
const Book = require("../models/Book");

// GET /api/wishlist
const getWishlist = async (req, res) => {
  try {
    const items = await WishlistItem.find({ user: req.user._id }).populate("book");
    res.status(200).json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch wishlist.", error: error.message });
  }
};

// POST /api/wishlist
const addToWishlist = async (req, res) => {
  try {
    const { bookId } = req.body;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found." });
    }

    const existing = await WishlistItem.findOne({ user: req.user._id, book: bookId });
    if (existing) {
      // Duplicate wishlist item — reject instead of creating a copy.
      return res.status(400).json({ success: false, message: "This book is already in your wishlist." });
    }

    const item = await WishlistItem.create({ user: req.user._id, book: bookId });
    res.status(201).json({ success: true, message: "Book added to wishlist.", item });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to add to wishlist.", error: error.message });
  }
};

// DELETE /api/wishlist/:id
const removeFromWishlist = async (req, res) => {
  try {
    const item = await WishlistItem.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!item) {
      return res.status(404).json({ success: false, message: "Wishlist item not found." });
    }
    res.status(200).json({ success: true, message: "Item removed from wishlist." });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to remove item.", error: error.message });
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };

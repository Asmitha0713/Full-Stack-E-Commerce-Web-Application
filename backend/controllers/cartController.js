const CartItem = require("../models/CartItem");
const Book = require("../models/Book");

// GET /api/cart — returns the logged-in user's cart with full book details populated.
const getCart = async (req, res) => {
  try {
    const items = await CartItem.find({ user: req.user._id }).populate("book");
    res.status(200).json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch cart.", error: error.message });
  }
};

// POST /api/cart — add a book to cart, or increase quantity if it's already there.
const addToCart = async (req, res) => {
  try {
    const { bookId, quantity = 1 } = req.body;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found." });
    }

    let item = await CartItem.findOne({ user: req.user._id, book: bookId });

    if (item) {
      // Duplicate cart item handling: instead of creating a second row,
      // we simply increase the quantity on the existing one.
      item.quantity += Number(quantity);
      await item.save();
      return res.status(200).json({ success: true, message: "Cart quantity updated.", item });
    }

    item = await CartItem.create({ user: req.user._id, book: bookId, quantity });
    res.status(201).json({ success: true, message: "Book added to cart.", item });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to add to cart.", error: error.message });
  }
};

// PUT /api/cart/:id — update quantity of a cart item.
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
      return res.status(400).json({ success: false, message: "Quantity must be at least 1." });
    }

    const item = await CartItem.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { quantity },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ success: false, message: "Cart item not found." });
    }

    res.status(200).json({ success: true, message: "Cart updated.", item });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update cart.", error: error.message });
  }
};

// DELETE /api/cart/:id — remove one item from cart.
const removeFromCart = async (req, res) => {
  try {
    const item = await CartItem.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!item) {
      return res.status(404).json({ success: false, message: "Cart item not found." });
    }
    res.status(200).json({ success: true, message: "Item removed from cart." });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to remove item.", error: error.message });
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart };

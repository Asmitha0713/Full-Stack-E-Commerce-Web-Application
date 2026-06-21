const mongoose = require("mongoose");

// Each document = one book saved to one user's wishlist.
const wishlistItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  },
  { timestamps: true }
);

wishlistItemSchema.index({ user: 1, book: 1 }, { unique: true });

module.exports = mongoose.model("WishlistItem", wishlistItemSchema);

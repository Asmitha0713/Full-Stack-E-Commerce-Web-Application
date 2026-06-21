const mongoose = require("mongoose");

// Each document = one book inside one user's cart.
// The unique index on (user, book) is what enforces "no duplicate cart item"
// at the database level — a second add will be caught and handled as a quantity update.
const cartItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 },
  },
  { timestamps: true }
);

cartItemSchema.index({ user: 1, book: 1 }, { unique: true });

module.exports = mongoose.model("CartItem", cartItemSchema);

const mongoose = require("mongoose");

// Represents one book in the catalogue.
const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Fiction", "Non-Fiction", "Academic", "Children", "Comics", "Self-Help", "Biography"],
    },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    description: { type: String, required: true },
    coverImage: { type: String, required: true }, // image URL
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);

const mongoose = require("mongoose");

// A "request" is created when a user asks the admin for a book
// (e.g. wants more copies than are in stock, or wants it reserved).
// The admin then accepts or rejects it from the admin dashboard.
const requestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    quantity: { type: Number, required: true, min: 1 },
    message: { type: String, trim: true, default: "" },
    status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
    respondedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Request", requestSchema);

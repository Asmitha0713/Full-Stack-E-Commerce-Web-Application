const Request = require("../models/Request");
const Book = require("../models/Book");

// POST /api/requests — a logged-in user asks the admin for a book
// (e.g. wants a copy reserved, or wants more than current stock allows).
const createRequest = async (req, res) => {
  try {
    const { bookId, quantity, message } = req.body;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found." });
    }

    const request = await Request.create({
      user: req.user._id,
      book: bookId,
      quantity,
      message,
    });

    res.status(201).json({ success: true, message: "Request submitted successfully.", request });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to submit request.", error: error.message });
  }
};

// GET /api/requests/my — the logged-in user's own request history + status.
const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ user: req.user._id })
      .populate("book")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, requests });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch requests.", error: error.message });
  }
};

// GET /api/requests  (admin only) — every request from every user, newest first.
// Supports ?status=pending|accepted|rejected and ?page=&limit= for pagination.
const getAllRequests = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (status && status !== "All") filter.status = status;

    const pageNum = Number(page);
    const limitNum = Number(limit);

    const total = await Request.countDocuments(filter);
    const requests = await Request.find(filter)
      .populate("user", "name email")
      .populate("book", "title coverImage price")
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      requests,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
      totalRequests: total,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch requests.", error: error.message });
  }
};

// PUT /api/requests/:id/status  (admin only) — accept or reject a request.
const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body; // expected: "accepted" or "rejected"

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ success: false, message: "Status must be 'accepted' or 'rejected'." });
    }

    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found." });
    }
    if (request.status !== "pending") {
      return res.status(400).json({ success: false, message: "This request has already been responded to." });
    }

    request.status = status;
    request.respondedAt = new Date();
    await request.save();

    res.status(200).json({ success: true, message: `Request ${status}.`, request });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update request.", error: error.message });
  }
};

module.exports = { createRequest, getMyRequests, getAllRequests, updateRequestStatus };

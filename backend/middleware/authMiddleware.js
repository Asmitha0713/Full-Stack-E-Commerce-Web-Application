const jwt = require("jsonwebtoken");
const User = require("../models/User");


const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ success: false, message: "No token provided. Please log in." });
    }

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      
      return res.status(401).json({ success: false, message: "Invalid or expired token. Please log in again." });
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ success: false, message: "User no longer exists." });
    }
    if (user.isBanned) {
      return res.status(403).json({ success: false, message: "Your account has been banned." });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ success: false, message: "Authentication error.", error: error.message });
  }
};


const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  return res.status(403).json({ success: false, message: "Access denied. Admins only." });
};

module.exports = { protect, isAdmin };

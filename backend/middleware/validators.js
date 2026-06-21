const { body, validationResult } = require("express-validator");

// Runs after the rule chains below; if any rule failed, it stops the
// request here with a clean JSON error instead of letting bad data through.
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

const registerRules = [
  body("name").trim().notEmpty().withMessage("Name is required."),
  body("email").trim().isEmail().withMessage("A valid email is required."),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters."),
  body("phone")
    .trim()
    .matches(/^[0-9+\-\s]{7,15}$/)
    .withMessage("Enter a valid phone number."),
  handleValidation,
];

const loginRules = [
  body("email").trim().isEmail().withMessage("A valid email is required."),
  body("password").notEmpty().withMessage("Password is required."),
  handleValidation,
];

const bookRules = [
  body("title").trim().notEmpty().withMessage("Title is required."),
  body("author").trim().notEmpty().withMessage("Author is required."),
  body("category").notEmpty().withMessage("Category is required."),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number."),
  body("stock").isInt({ min: 0 }).withMessage("Stock must be a non-negative whole number."),
  body("description").trim().notEmpty().withMessage("Description is required."),
  body("coverImage").trim().notEmpty().withMessage("Cover image URL is required."),
  handleValidation,
];

const requestRules = [
  body("bookId").notEmpty().withMessage("Book is required."),
  body("quantity").isInt({ min: 1 }).withMessage("Quantity must be at least 1."),
  handleValidation,
];

module.exports = { registerRules, loginRules, bookRules, requestRules };

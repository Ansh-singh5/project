const { body } = require("express-validator")

const validateProduct = [
    body("name").trim().notEmpty().withMessage("Product name is required"),
    body("description").optional().trim(),
    body("price").isFloat({ min: 0 }).withMessage("Price must be greater than or equal to 0"),
    body("brand").trim().notEmpty().withMessage("Brand is required"),
    body("category").trim().notEmpty().withMessage("Category is required"),
    body("stock").optional().isInt({ min: 0 }).withMessage("Stock cannot be negative"),
    body("rating").optional().isFloat({ min: 0, max: 5 }).withMessage("Rating must be between 0 and 5"),
]

module.exports = validateProduct
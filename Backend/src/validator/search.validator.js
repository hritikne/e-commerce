import { query, validationResult } from 'express-validator';

function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: "Search validation error",
            success: false,
            errors: errors.array()
        });
    }
    next();
}

export const validateSearch = [
    query('q')
        .trim()
        .notEmpty().withMessage('Search query cannot be empty')
        .isLength({ max: 100 }).withMessage('Search query cannot exceed 100 characters')
        .escape(), // encodes HTML entities - helps if q is ever reflected back in HTML
    handleValidationErrors
];

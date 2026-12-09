const { body, validationResult } = require("express-validator");

const validateUserSignup = [
    body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required"),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email address")
        .normalizeEmail(),

    body("password")
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        next();
    }
];

const validateUserLogin = [
    body("identifier")
        .optional()
        .trim(),

    body("email")
        .optional()
        .trim(),

    body("username")
        .optional()
        .trim(),

    body("password")
        .notEmpty()
        .withMessage("Password is required"),

    (req, res, next) => {
        const identifier = req.body.identifier ||
            req.body.email ||
            req.body.username;

        if (!identifier) {
            return res.status(400).json({
                message: "Username or email is required"
            });
        }

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = {
    validateUserSignup,
    validateUserLogin
};
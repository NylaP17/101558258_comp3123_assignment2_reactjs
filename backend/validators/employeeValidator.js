const { body, validationResult } = require("express-validator");

const employeeFields = [
    "first_name",
    "last_name",
    "email",
    "position",
    "salary",
    "date_of_joining",
    "department"
];

const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            errors: errors.array()
        });
    }

    next();
};

// All fields required when creating an employee
const employeeValidationRules = [
    body("first_name").trim().notEmpty().withMessage("First name is required"),
    body("last_name").trim().notEmpty().withMessage("Last name is required"),
    body("email").trim().isEmail().withMessage("Enter a valid employee email").normalizeEmail(),
    body("position").trim().notEmpty().withMessage("Position is required"),
    body("salary").isFloat({ min: 0 }).withMessage("Salary must be a non-negative number"),
    body("date_of_joining").isISO8601().withMessage("Enter a valid joining date"),
    body("department").trim().notEmpty().withMessage("Department is required"),
    validateRequest
];

// Only validate fields supplied when updating an employee
const employeeUpdateValidationRules = [
    (req, res, next) => {
        const hasFields = employeeFields.some(
            (field) => req.body[field] !== undefined
        );

        if (!hasFields) {
            return res.status(400).json({
                message: "At least one employee field is required for an update"
            });
        }

        next();
    },

    body("first_name").optional().trim().notEmpty().withMessage("First name cannot be empty"),
    body("last_name").optional().trim().notEmpty().withMessage("Last name cannot be empty"),
    body("email").optional().trim().isEmail().withMessage("Enter a valid employee email").normalizeEmail(),
    body("position").optional().trim().notEmpty().withMessage("Position cannot be empty"),
    body("salary").optional().isFloat({ min: 0 }).withMessage("Salary must be a non-negative number"),
    body("date_of_joining").optional().isISO8601().withMessage("Enter a valid joining date"),
    body("department").optional().trim().notEmpty().withMessage("Department cannot be empty"),
    validateRequest
];

module.exports = {
    employeeValidationRules,
    employeeUpdateValidationRules
};
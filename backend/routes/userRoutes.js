const express = require("express");
const router = express.Router();

const { signup, login } = require("../controllers/userController");

const {
    validateUserSignup,
    validateUserLogin
} = require("../validators/userValidator");

router.post("/signup", validateUserSignup, signup);
router.post("/login", validateUserLogin, login);

module.exports = router;
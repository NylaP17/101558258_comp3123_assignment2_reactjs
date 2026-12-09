const express = require("express");
const router = express.Router();

const {
    createEmployee,
    getEmployees,
    getEmployee,
    updateEmployee,
    deleteEmployee,
    searchEmployees,
    uploadEmployeeProfilePicture
} = require("../controllers/employeeController");

const authenticate = require("../middleware/authentication");
const upload = require("../middleware/upload");

const {
    employeeValidationRules,
    employeeUpdateValidationRules
} = require("../validators/employeeValidator");

router.use(authenticate);

router.route("/employees")
    .get(getEmployees)
    .post(employeeValidationRules, createEmployee)
    .delete(deleteEmployee);

router.get("/employees/search", searchEmployees);

router.post(
    "/employees/:eid/profile-picture",
    upload.single("profile_picture"),
    uploadEmployeeProfilePicture
);

router.route("/employees/:eid")
    .get(getEmployee)
    .put(employeeUpdateValidationRules, updateEmployee);

module.exports = router;
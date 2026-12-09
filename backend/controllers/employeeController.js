const Employee = require("../models/Employee");

const allowedFields = [
    "first_name",
    "last_name",
    "email",
    "position",
    "salary",
    "date_of_joining",
    "department"
];

const createEmployee = async (req, res) => {
    try {
        const employeeData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                employeeData[field] = req.body[field];
            }
        });

        const employee = await Employee.create({
            ...employeeData,
            user: req.user.id
        });

        res.status(201).json({
            message: "Employee created successfully",
            employee
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({
            user: req.user.id
        });

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getEmployee = async (req, res) => {
    try {
        const employee = await Employee.findOne({
            _id: req.params.eid,
            user: req.user.id
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const updateEmployee = async (req, res) => {
    try {
        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        const employee = await Employee.findOneAndUpdate(
            {
                _id: req.params.eid,
                user: req.user.id
            },
            updateData,
            { new: true, runValidators: true }
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee updated successfully",
            employee
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findOneAndDelete({
            _id: req.query.eid,
            user: req.user.id
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(204).send();
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const searchEmployees = async (req, res) => {
    try {
        const { q } = req.query;

        if (!q || !q.trim()) {
            return res.status(400).json({
                message: "Search query is required"
            });
        }

        const searchRegex = new RegExp(q.trim(), "i");

        const employees = await Employee.find({
            user: req.user.id,
            $or: [
                { first_name: searchRegex },
                { last_name: searchRegex },
                { email: searchRegex },
                { position: searchRegex },
                { department: searchRegex }
            ]
        });

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const uploadEmployeeProfilePicture = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a profile picture"
            });
        }

        const employee = await Employee.findOneAndUpdate(
            {
                _id: req.params.eid,
                user: req.user.id
            },
            {
                profile_picture: req.file.filename
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Profile picture uploaded successfully",
            employee
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createEmployee,
    getEmployees,
    getEmployee,
    updateEmployee,
    deleteEmployee,
    searchEmployees,
    uploadEmployeeProfilePicture
};
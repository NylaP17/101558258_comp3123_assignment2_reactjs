require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const path = require("path");
const app = express();

app.use(express.json());
app.use(
    helmet({
        crossOriginResourcePolicy: {
            policy: "cross-origin"
        }
    })
);
app.use(morgan("dev"));
app.use(cors());

app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100
    })
);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/emp", employeeRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.get("/health", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server is running"
    });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
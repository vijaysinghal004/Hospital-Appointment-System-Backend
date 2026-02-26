const express = require("express");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Routes
const authRoute = require("./routes/authRoute");
const userRoute = require("./routes/userRoute");
const doctorRoute = require("./routes/doctorRoute");
const appointmentRoute=require("./routes/appointmentRoutes")
// const ownerRoute=require("./routes/OwnerRoute.js")

// Database connection
connectDB();

// Middlewares
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Route setup
app.use("/api/auth", authRoute);
app.use("/api/user", userRoute);
app.use("/api/doctor", doctorRoute);
app.use("/api/appointment",appointmentRoute);
// app.use("/api/owner",ownerRoute)

// Test route
app.get("/", (req, res) => {
    res.send("Hospital Appointment Server Running");
});

// Start server
app.listen(process.env.PORT || 8080, () => {
    console.log("Server running on port 8080");
});
const express = require("express");
const {
    addDoctor,
    editDoctor,
    getDoctorById,
    getAllDoctors,
    deleteDoctor,
    bookAppointment
} = require("../controllers/doctorController");

const { upload } = require("../middlewares/multer");
const { isAuth } = require("../middlewares/isAuth");

const doctorRoute = express.Router();

// Add Doctor (Owner Only)
doctorRoute.post(
    "/add-doctor",
    isAuth,
    upload.single("image"),
    addDoctor
);


// Edit Doctor
doctorRoute.post(
    "/edit-doctor/:doctorId",
    isAuth,
    upload.single("image"),
    editDoctor
);


// Delete Doctor
doctorRoute.delete(
    "/delete-doctor/:doctorId",
    isAuth,
    deleteDoctor
);



// Get All Doctors
doctorRoute.get("/get-all-doctors", getAllDoctors);
doctorRoute.get("/get-doctor/:doctorId", getDoctorById);

//book-appointment
doctorRoute.post("/book-appointment",isAuth, bookAppointment);

module.exports = doctorRoute;
const express = require("express");
const router = express.Router();
const { getMyAppointments } = require("../controllers/appointmentController");
const {isAuth } = require("../middlewares/isAuth");

router.get("/my-appointments", isAuth, getMyAppointments);

module.exports = router;
const Appointment = require("../models/appointmentModel");

exports.getMyAppointments = async (req, res) => {
  try {
    const userId = req.userId;

    const appointments = await Appointment.find({ user: userId })
      .populate("doctor", "name image specialization experience");

    return res.status(200).json({
      success: true,
      appointments
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching appointments"
    });
  }
};
// const Doctor = require("../models/doctorModel");
// const User = require("../models/userModel");

// exports.ownerDashboard = async (req, res) => {
//   try {

//     const user = await User.findById(req.userId);

//     if (!user || user.role !== "owner") {
//       return res.status(403).json({
//         success: false,
//         message: "Only owner can access dashboard"
//       });
//     }

//     // 📊 Total Doctors
//     const totalDoctors = await Doctor.countDocuments();

//     // 📅 Total Appointments Today
//     const doctors = await Doctor.find();

//     let totalAppointmentsToday = 0;
//     let totalRevenueToday = 0;
//     let availableDoctors = 0;
//     let fullyBookedDoctors = 0;

//     doctors.forEach(doc => {
//       totalAppointmentsToday += doc.currentAppointments;
//       totalRevenueToday += doc.currentAppointments * doc.consultationFee;

//       if (doc.currentAppointments < doc.maxDailyPatients) {
//         availableDoctors++;
//       } else {
//         fullyBookedDoctors++;
//       }
//     });

//     return res.status(200).json({
//       success: true,
//       dashboard: {
//         totalDoctors,
//         totalAppointmentsToday,
//         totalRevenueToday,
//         availableDoctors,
//         fullyBookedDoctors
//       }
//     });

//   } catch (err) {
//     return res.status(500).json({
//       success: false,
//       message: "Dashboard error: " + err.message
//     });
//   }
// };
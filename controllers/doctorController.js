const appointmentModel = require("../models/appointmentModel");
const Doctor = require("../models/doctorModel");
const User = require("../models/userModel");
const uploadOnCloudinary = require("../utils/Cloudinary");


exports.addDoctor = async (req, res) => {
  try {

    const user = await User.findById(req.userId);

    if (!user || user.role !== "owner") {
      return res.status(403).json({
        success: false,
        message: "Only owner can add doctor"
      });
    }


    const {
      doctorId,
      name,
      specialization,
      consultationFee,
      experience,
      maxDailyPatients
    } = req.body;

 let image = "";

if (req.file) {
  image = await uploadOnCloudinary(req.file.path);
}

    const doctor = await Doctor.create({
      doctorId,
      name,
      specialization,
      consultationFee,
      experience,
      maxDailyPatients,
      image
    });

    res.status(201).json({
      message: "Doctor added successfully",
      doctor
    });

  } catch (err) {
      console.log(err);  

    res.status(500).json({
      message: "Error adding doctor",
      error: err.message
    });
  }
};


exports.editDoctor = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user || user.role !== "owner") {
      return res.status(403).json({
        message: "Only owner can edit doctor"
      });
    }



    const { docId } = req.params;

    const updateData = { ...req.body };
if (req.file) {
  const imageUrl = await uploadOnCloudinary(req.file.path);
  updateData.image = imageUrl;
}


    const doctor = await Doctor.findOneAndUpdate(
      { docId },
      updateData,
      { new: true }
    );

    res.json({
      message: "Doctor updated successfully",
      doctor
    });

  } catch (err) {
    res.status(500).json({
      message: "Error updating doctor",
      error: err.message
    });
  }
};


exports.deleteDoctor = async (req, res) => {
  try {

    if (req.user.role !== "owner") {
      return res.status(403).json({
        message: "Only owner can delete doctor"
      });
    }

    const { doctorId } = req.params;

    await Doctor.findOneAndDelete({ doctorId });

    res.json({
      message: "Doctor deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: "Error deleting doctor",
      error: err.message
    });
  }
};



exports.getAllDoctors = async (req, res) => {
  try {

    const doctors = await Doctor.find();

    res.json(doctors);

  } catch (err) {
    res.status(500).json({
      message: "Error fetching doctors",
      error: err.message
    });
  }
};


exports.getDoctorById = async (req, res) => {
  try {

    const { docId } = req.params;

    const doctor = await Doctor.findOne({ docId });

    res.json(doctor);

  } catch (err) {
    res.status(500).json({
      message: "Error fetching doctor",
      error: err.message
    });
  }
};


// exports.bookAppointment = async (req, res) => {

//   try {

//     const { specialization } = req.body;

//     // Find available doctors of that specialization
//     const doctors = await Doctor.find({
//       specialization,
//       $expr: { $lt: ["$currentAppointments", "$maxDailyPatients"] }
//     }).sort({ currentAppointments: 1 });

//     // If no doctor available
//     if (doctors.length === 0) {
//       return res.status(400).json({
//         message: "All doctors are fully booked"
//       });
//     }

//     // Select doctor with fewest appointments
//     const selectedDoctor = doctors[0];

//     selectedDoctor.currentAppointments += 1;
//     await selectedDoctor.save();

//     res.json({
//       message: "Appointment booked successfully",
//       doctor: selectedDoctor
//     });

//   } catch (err) {
//     res.status(500).json({
//       message: "Booking failed",
//       error: err.message
//     });
//   }
// };
exports.bookAppointment = async (req, res) => {
  try {
    const { specialization } = req.body;

    const doctors = await Doctor.find({
      specialization,
      $expr: { $lt: ["$currentAppointments", "$maxDailyPatients"] }
    }).sort({ currentAppointments: 1 });

    if (doctors.length === 0) {
      return res.status(400).json({
        message: "All doctors are fully booked"
      });
    }

    const selectedDoctor = doctors[0];

    // increase count
    selectedDoctor.currentAppointments += 1;
    await selectedDoctor.save();

    const appointment = await appointmentModel.create({
      user: req.userId,
      doctor: selectedDoctor._id,
      specialization: selectedDoctor.specialization,
      consultationFee: selectedDoctor.consultationFee,
    });

    res.json({
      message: "Appointment booked successfully",
      appointment
    });

  } catch (err) {
    res.status(500).json({
      message: "Booking failed",
      error: err.message
    });
  }
};
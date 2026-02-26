const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  doctorId: {
    type: String,
    required: true,
    unique: true
  },

  name: {
    type: String,
    required: true,
    trim: true
  },
  
  image: {
    type: String, 
    required: true
  },

  specialization: {
    type: String,
    required: true
  },

  consultationFee: {
    type: Number,
    required: true
  },

  experience: {
    type: Number,
    required: true
  },

  maxDailyPatients: {
    type: Number,
    required: true
  },

  currentAppointments: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

module.exports = mongoose.model("Doctor", doctorSchema);
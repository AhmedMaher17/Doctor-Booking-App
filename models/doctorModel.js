const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  specialty: {
    type: String,
    required: true,
  },
  clinicHours: {
    start: String, // مثلًا "09:00"
    end: String,   // مثلًا "17:00"
  },
  queueNumber: {
    type: Number,
    default: 0,
  },
  phone: {
    type: String,
  }
}, { timestamps: true });

const Doctor = mongoose.model("Doctor", doctorSchema);

module.exports = Doctor;

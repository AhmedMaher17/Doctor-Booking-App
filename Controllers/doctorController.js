const Doctor = require("../models/doctorModel");

// جلب جميع الأطباء
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// جلب دكتور حسب ID
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// إضافة دكتور جديد
const addDoctor = async (req, res) => {
  try {
    const { name, specialty, clinicHours, phone } = req.body;
    const doctor = await Doctor.create({ name, specialty, clinicHours, phone });
    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  getAllDoctors,
  getDoctorById,
  addDoctor,
};

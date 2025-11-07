const express = require("express");
const router = express.Router();
const Appointment = require("../models/appointmentModel");

// إنشاء حجز جديد (POST)
router.post("/", async (req, res) => {
  try {
    const { userId, doctorId, date, time } = req.body;

    // التحقق من البيانات المطلوبة
    if (!userId || !doctorId || !date || !time) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    // إنشاء حجز جديد
    const appointment = await Appointment.create({
      userId,
      doctorId,
      date,
      time,
    });

    res.status(201).json({
      message: "Appointment created successfully",
      appointment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// جلب كل المواعيد (GET)
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("userId", "name phone") // عرض بيانات المستخدم
      .populate("doctorId", "name specialization"); // عرض بيانات الدكتور

    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;

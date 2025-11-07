// controllers/appointmentController.js

const Appointment = require("../models/appointmentModel");
const Doctor = require("../models/doctorModel");
const User = require("../models/userModel");
const { processVodafoneCashPayment } = require("../services/paymentService"); // ✅ استدعاء بوابة الدفع الفعلية

// إنشاء ميعاد جديد
const createAppointment = async (req, res) => {
  try {
    const { userId, doctorId, date, time, paymentMethod } = req.body;

    // 1️⃣ التحقق من وجود البيانات المطلوبة
    if (!userId || !doctorId || !date || !time) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2️⃣ التحقق من وجود الدكتور
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // 3️⃣ التحقق من وجود المستخدم
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 4️⃣ إنشاء الميعاد بالحالة المبدئية pending
    const appointment = await Appointment.create({
      userId,
      doctorId,
      date,
      time,
      status: "pending",
    });

    // 5️⃣ تنفيذ عملية الدفع (محاكاة حقيقية لفودافون كاش فقط حالياً)
    if (paymentMethod === "vodafone") {
      const paymentResult = await processVodafoneCashPayment(user.phone, 
        doctor.price || 100);

      if (!paymentResult.success) {
        appointment.status = "cancelled";
        await appointment.save();
        return res.status(400).json({
          message: "Payment failed, appointment cancelled",
          error: paymentResult.message,
        });
      }

      // ✅ تحديث الميعاد في حالة نجاح الدفع
      appointment.status = "confirmed";
      appointment.payment = paymentResult.data;
      await appointment.save();
    }

    // 6️⃣ الرد النهائي
    res.status(201).json({
      message: "Appointment created successfully",
      appointment,
    });
  } catch (error) {
    console.error("❌ Error while creating appointment:", error);
    res.status(500).json({
      message: "Server error while creating appointment",
      error: error.message,
    });
  }
};

// جلب كل المواعيد (مثلاً للـ admin)
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("userId", "name phone")
      .populate("doctorId", "name specialty price");

    res.status(200).json(appointments);
  } catch (error) {
    console.error("❌ Error while fetching appointments:", error);
    res.status(500).json({
      message: "Server error while fetching appointments",
      error: error.message,
    });
  }
};

// إلغاء الميعاد
const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.status(200).json({ message: "Appointment cancelled successfully" });
  } catch (error) {
    console.error("❌ Error while cancelling appointment:", error);
    res.status(500).json({
      message: "Server error while cancelling appointment",
      error: error.message,
    });
  }
};

module.exports = {
  createAppointment,
  getAllAppointments,
  cancelAppointment,
};

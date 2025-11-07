// services/availabilityService.js

const Appointment = require("../models/appointmentModel");

// ✅ التحقق من توافر الموعد قبل الحجز
const checkAvailability = async (doctorId, date, time) => {
  try {
    // 1️⃣ نتحقق من وجود بيانات الحجز
    if (!doctorId || !date || !time) {
      throw new Error("بيانات الموعد غير مكتملة");
    }

    // 2️⃣ نبحث عن أي حجز لنفس الدكتور في نفس التوقيت
    const existingAppointment = await Appointment.findOne({
      doctorId,
      date,
      time,
    });

    // 3️⃣ لو فيه حجز بالفعل → الموعد غير متاح
    if (existingAppointment) {
      return {
        available: false,
        message: "❌ هذا الموعد محجوز بالفعل",
      };
    }

    // ✅ لو مش محجوز → الموعد متاح
    return {
      available: true,
      message: "✅ الموعد متاح للحجز",
    };
  } catch (error) {
    return {
      available: false,
      message: error.message,
    };
  }
};

module.exports = { checkAvailability };

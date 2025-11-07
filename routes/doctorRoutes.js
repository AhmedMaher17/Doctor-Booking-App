const express = require("express");
const router = express.Router();

// استيراد دوال التحكم من controller (هننشئه قريبًا)
const {
  getAllDoctors,
  getDoctorById,
  addDoctor,
} = require("../controllers/doctorController");

// استيراد الميدل وير لحماية المسارات
const { protect } = require("../middleware/authMiddleware");

// ✅ جلب جميع الأطباء
router.get("/", getAllDoctors);

// ✅ جلب دكتور واحد حسب ID
router.get("/:id", getDoctorById);

// ✅ إضافة دكتور جديد (محمية)
router.post("/", protect, addDoctor);

module.exports = router;

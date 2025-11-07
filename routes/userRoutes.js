const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require("../controllers/userController");

// ✅ لاحظ هنا إننا بنستورد protect من جوه {}
const { protect } = require("../middleware/authMiddleware");
// ✅ تسجيل مستخدم جديد
router.post("/register", registerUser);

// ✅ تسجيل الدخول
router.post("/login", loginUser);

// ✅ جلب بيانات المستخدم الحالي (يتطلب توكن)
router.get("/profile", protect, getUserProfile);

module.exports = router;


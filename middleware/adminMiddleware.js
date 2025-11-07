// middleware/adminMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// ✅ Middleware للتحقق إن المستخدم أدمن
const adminMiddleware = async (req, res, next) => {
  try {
    // نتحقق إن المستخدم موجود في الـ request (بعد الـ authMiddleware)
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized, user not found" });
    }

    // نجيب بيانات المستخدم من الداتابيس
    const user = await User.findById(req.user.id);

    // نتحقق إن المستخدم أدمن
    if (user && user.role === "admin") {
      next(); // السماح بالوصول
    } else {
      return res.status(403).json({ message: "Access denied, admin only" });
    }
  } catch (error) {
    console.error("Admin middleware error:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = adminMiddleware;

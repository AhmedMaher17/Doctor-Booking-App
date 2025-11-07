const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// ✅ التحقق من التوكن
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      // ✅ فك التوكن
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // ✅ جلب بيانات المستخدم بدون الباسورد
      req.user = await User.findById(decoded.id).select("-password");

      next(); // نكمّل للخطوة اللي بعدها
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  // ✅ لو مفيش توكن
  if (!token) {
    res.status(401).json({ message: "Not authorized, no token" });
  }
};

// ✅ التصدير الصح
module.exports = { protect };

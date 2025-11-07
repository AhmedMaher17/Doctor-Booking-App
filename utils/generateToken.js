const jwt = require("jsonwebtoken"); // استيراد مكتبة JWT لتوليد التوكن

// دالة لتوليد توكن بناءً على ID المستخدم
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d", // مدة صلاحية التوكن 30 يوم
  });
};

module.exports = generateToken; // تصدير الدالة لاستخدامها في باقي المشروع

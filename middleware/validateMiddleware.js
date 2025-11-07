
// ✅ التحقق من إدخال بيانات الحجز
const validateAppointment = (req, res, next) => {
  const { doctorId, date, time } = req.body;

  if (!doctorId || !date || !time) {
    return res.status(400).json({ message: "جميع الحقول مطلوبة لإتمام الحجز" });
  }

  next();
};

// ✅ مثال آخر للتحقق من التسجيل
const validateRegister = (req, res, next) => {
  const { name, email, phone, password } = req.body;

  if (!name || !email || !phone || !password) {
    return res.status(400).json({ message: "من فضلك املأ جميع الحقول" });
  }

  next();
};

module.exports = { validateAppointment, validateRegister };

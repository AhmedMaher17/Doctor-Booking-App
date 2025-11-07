const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

// ✅ توليد JWT Token
function generateToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "15m", // صلاحية التوكن 30 يوم
  });
}

// ✅ تسجيل مستخدم جديد (Register)
const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password, clientNumber } = req.body;

    // تحقق من البيانات
    if (!name || !email || !phone || !password || !clientNumber) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    // تحقق إذا كان المستخدم موجود بالفعل
    const userExists = await User.findOne({ phone });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // إنشاء مستخدم جديد
    const user = await User.create({ name, phone, password ,email ,clientNumber});

    // استرجاع البيانات بدون الباسورد
    res.status(201).json({
      _id: user.id,
      name: user.name,
      phone: user.phone,
      token: generateToken(user._id),
    });
  } catch (error) {
  console.error("❌ Error while registering user:", error);
  res.status(500).json({ message: error.message });
}
};

// ✅ تسجيل الدخول (Login)
const loginUser = async (req, res) => {
  try {
    const { phone, password } = req.body;

    const user = await User.findOne({ phone });

    if (user && (await user.comparePassword(password))) {
      res.json({
        _id: user.id,
        name: user.name,
        phone: user.phone,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid phone or password" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ جلب بيانات المستخدم الحالي (Get Profile)
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
};

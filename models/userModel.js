const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

// 🔹 إنشاء شكل بيانات المستخدم
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    clientNumber: { type: Number, required: true },
  },
  { timestamps: true } // بيضيف createdAt و updatedAt تلقائيًا
);

// 🔹 قبل ما نحفظ المستخدم، نعمل تشفير للباسورد
userSchema.pre("save", async function (next) {
  // لو الباسورد متغيرتش، متعملش حاجة
  if (!this.isModified("password")) return next();

  // نولّد salt لتقوية التشفير
  const salt = await bcrypt.genSalt(10);

  // نعمل تشفير للباسورد قبل الحفظ
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// 🔹 دالة لمقارنة الباسورد المدخلة بالباسورد المشفّرة
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// 🔹 إنشاء وتصدير الموديل
const User = mongoose.model("User", userSchema);
module.exports = User;

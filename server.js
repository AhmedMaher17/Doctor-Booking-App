// server.js
const dotenv = require("dotenv");
const app = require("./app");
const connectDB = require("./config/dbConn");

// تحميل متغيرات البيئة
dotenv.config();

// تحديد البورت
const PORT = process.env.PORT || 5000;

// الاتصال بقاعدة البيانات وتشغيل السيرفر
connectDB();

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

// app.js
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const { errorHandler } = require("./middleware/errorMiddleware");

// تحميل متغيرات البيئة من .env
dotenv.config();

// إنشاء التطبيق
const app = express();

// Middlewares عامة
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan("dev"));

// المسارات (Routes)
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/doctors", require("./routes/doctorRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));

// التعامل مع أي مسار غير موجود
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ميدل وير الأخطاء
app.use(errorHandler);

// تصدير التطبيق ليستخدمه server.js
module.exports = app;

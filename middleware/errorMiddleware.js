// middleware/errorMiddleware.js
const { logErrorToFile, logErrorToConsole } = require("../utils/logger");

// ✅ Middleware مركزي لمعالجة الأخطاء
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  const message = err.message || "حدث خطأ غير متوقع في السيرفر";

  // 🧾 سجل الخطأ في الكونسول والملف
  logErrorToConsole(err);
  logErrorToFile(`[${req.method}] ${req.originalUrl} | ${statusCode} | ${message}`);

  // 📤 أرسل الرد للعميل
  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = { errorHandler };

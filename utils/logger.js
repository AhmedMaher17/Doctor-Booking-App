const fs = require("fs");
const path = require("path");

// 🔹 تحديد مكان ملف السجلات (logs/error.log)
const logFilePath = path.join(__dirname, "../logs/error.log");

// 🔹 إنشاء فولدر logs لو مش موجود
if (!fs.existsSync(path.join(__dirname, "../logs"))) {
  fs.mkdirSync(path.join(__dirname, "../logs"));
}

// 🔹 دالة لتسجيل الأخطاء في ملف خارجي
const logErrorToFile = (errorMessage) => {
  const logMessage = `[${new Date().toISOString()}] ${errorMessage}\n`;
  fs.appendFileSync(logFilePath, logMessage, "utf8");
};

// 🔹 دالة لتسجيل الأخطاء في الكونسول مع تنسيق
const logErrorToConsole = (error) => {
  console.error("🚨 ERROR:", error.message || error);
  if (error.stack) {
    console.error("STACK:", error.stack);
  }
};

// 🔹 التصدير لاستخدامهم في أي مكان بالمشروع
module.exports = {
  logErrorToFile,
  logErrorToConsole,
};

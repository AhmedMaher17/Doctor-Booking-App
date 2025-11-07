const nodemailer = require("nodemailer"); // مكتبة لإرسال الإيميلات

// دالة لإرسال الإيميل
const sendEmail = async (to, subject, text) => {
  try {
    // إعداد بيانات الخادم (هنا Gmail)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // البريد اللي هيبعت
        pass: process.env.EMAIL_PASS, // كلمة المرور أو App Password
      },
    });

    // إرسال الرسالة
    await transporter.sendMail({
      from: process.env.EMAIL_USER, // البريد المرسل منه
      to, // المستلم
      subject, // العنوان
      text, // نص الرسالة
    });

    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error("❌ Email send failed:", error);
  }
};

module.exports = sendEmail;

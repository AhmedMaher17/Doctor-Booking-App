// services/smsService.js

// ✅ محاكاة إرسال رسالة SMS بعد الدفع أو الحجز
const sendSMS = async (phone, message) => {
  try {
    // 1️⃣ تحقق من وجود الرقم والنص
    if (!phone || !message) {
      throw new Error("الرقم أو الرسالة غير موجودين");
    }

    // 2️⃣ نحاكي الاتصال بخدمة إرسال الرسائل
    console.log(`📲 جاري إرسال الرسالة إلى ${phone}: "${message}"`);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // 3️⃣ نرجع نتيجة النجاح
    return {
      success: true,
      message: "تم إرسال الرسالة بنجاح ✅",
      data: { phone, text: message },
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};

module.exports = { sendSMS };

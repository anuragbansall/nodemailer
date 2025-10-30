import { sendEmail } from "./services/emailService.js";

(async () => {
  try {
    await sendEmail(
      "arbansal9266@gmail.com",
      "Test Subject",
      "Test email body"
    );
    console.log("✅ Email successfully sent!");
  } catch (err) {
    console.error("❌ Failed to send email:", err);
  }
})();

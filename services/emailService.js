import dotenv from "dotenv";
dotenv.config();
import transporter from "../config/emailConfig.js";

const { EMAIL_USER } = process.env;

export const sendEmail = async (to, subject, text) => {
  const mailOptions = {
    from: EMAIL_USER,
    to,
    subject,
    text,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

import dotenv from "dotenv";
dotenv.config();

import nodemailer from "nodemailer";

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  throw new Error("Missing EMAIL_USER or EMAIL_PASS in env");
}

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, 
  },
});

transporter.verify((error) => {
  if (error) {
    console.error("Email server connection failed:", error);
  } else {
    console.log("Email server ready to send messages");
  }
});

export const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Spotify" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("Email sent to:", to);
    console.log("Message ID:", info.messageId);
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
};

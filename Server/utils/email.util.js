import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function sendPasswordResetOtp(to, otp) {
  const info = await transporter.sendMail({
    from: `"Trivexa" <${process.env.GMAIL_USER}>`,
    to,
    subject: "Your password reset code",
    html: `
      <h2>Password Reset</h2>
      <p>Your verification code is:</p>
      <p style="font-size: 32px; font-weight: bold; letter-spacing: 8px;">${otp}</p>
      <p>This code expires in 10 minutes.</p>
      <p>If you didn't request this, ignore this email.</p>
    `,
  });
  return info;
}
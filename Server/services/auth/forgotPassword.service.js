import crypto from "crypto";
import User from "../../Models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import { hashWithSalt } from "../../utils/crypto.util.js";
import { sendPasswordResetOtp } from "../../utils/email.util.js";

export async function requestPasswordReset(email) {
  const user = await User.findOne({ email: email.toLowerCase().trim() });

  // Registered user only — no silent success
  if (!user) {
    throw new AppError("No account found with this email", 404);
  }

  // Generate 6-digit OTP
  const otp = crypto.randomInt(100000, 999999).toString();

  user.resetOtpHash       = hashWithSalt(otp);
  user.resetOtpExpiresAt  = new Date(Date.now() + 10 * 60 * 1000);
  user.resetOtpAttempts   = 0;
  await user.save();

  await sendPasswordResetOtp(user.email, otp);

  return { message: "OTP sent to your email" };
}
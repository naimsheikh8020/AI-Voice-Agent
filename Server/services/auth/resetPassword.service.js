import User from "../../models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import { verifyWithSalt } from "../../utils/crypto.util.js";
import { hashPassword } from "../../utils/validate.util.js";

export async function resetPassword(email, otp, newPassword) {
  if (!email || !otp || otp.length !== 6) {
    throw new AppError("Invalid request", 400);
  }
  if (!newPassword || newPassword.length < 8) {
    throw new AppError("Password must be at least 8 characters", 400);
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() })
    .select("+resetOtpHash +resetOtpExpiresAt +resetOtpAttempts");

  if (!user) {
    throw new AppError("Invalid or expired code", 400);
  }

  // 检查是否过期
  if (!user.resetOtpExpiresAt || user.resetOtpExpiresAt < new Date()) {
    throw new AppError("Code has expired", 400);
  }

  // 检查尝试次数（防止暴力破解）
  if (user.resetOtpAttempts >= 5) {
    throw new AppError("Too many failed attempts. Request a new code.", 429);
  }

  // 验证 OTP
  const isValid = verifyWithSalt(otp, user.resetOtpHash);
  if (!isValid) {
    user.resetOtpAttempts += 1;
    await user.save();
    throw new AppError("Invalid or expired code", 400);
  }

  // 更新密码，清除 OTP 相关字段
  user.passwordHash = await hashPassword(newPassword);
  user.resetOtpHash = null;
  user.resetOtpExpiresAt = null;
  user.resetOtpAttempts = 0;

  // 强制所有旧会话失效
  user.refreshTokenHash = null;
  user.refreshTokenExpiresAt = null;

  await user.save();

  return { message: "Password reset successfully" };
}
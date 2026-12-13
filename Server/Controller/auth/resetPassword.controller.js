import { resetPassword } from "../../services/auth/resetPassword.service.js";

export async function resetPasswordController(req, res) {
  const { email, otp, newPassword } = req.body;
  const result = await resetPassword(email, otp, newPassword);
  return res.status(200).json({ success: true, ...result });
}
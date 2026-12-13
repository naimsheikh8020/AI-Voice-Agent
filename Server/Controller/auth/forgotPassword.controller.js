import { requestPasswordReset } from "../../services/auth/forgotPassword.service.js";

export async function forgotPassword(req, res) {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }
  const result = await requestPasswordReset(email);
  return res.status(200).json({ success: true, ...result });
}
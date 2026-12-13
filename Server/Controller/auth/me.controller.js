import { getCurrentUser } from "../../services/auth/me.service.js";
import { AppError } from "../../errors/AppError.js";

export async function me(req, res) {
  const user = await getCurrentUser(req.user._id);
  if (!user) throw new AppError("User not found", 404);
  return res.status(200).json({ success: true, user });
}
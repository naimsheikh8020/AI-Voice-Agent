import { registerUser } from "../../services/auth/register.service.js";
import { setAuthCookies } from "../../utils/cookie.util.js";

export async function register(req, res) {
  const { user, accessToken, refreshToken } = await registerUser(req.body);
  setAuthCookies(res, accessToken, refreshToken);
  return res.status(201).json({ success: true, user });
}
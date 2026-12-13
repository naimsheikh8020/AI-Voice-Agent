import { loginUser } from "../../services/auth/login.service.js";
import { setAuthCookies } from "../../utils/cookie.util.js";

export async function login(req, res) {
  const { user, accessToken, refreshToken } = await loginUser(req.body);
  setAuthCookies(res, accessToken, refreshToken);
  return res.status(200).json({ success: true, user });
}
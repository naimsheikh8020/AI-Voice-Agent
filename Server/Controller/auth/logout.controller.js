import { logoutUser } from "../../services/auth/logout.service.js";
import { REFRESH_COOKIE, clearAuthCookies } from "../../utils/cookie.util.js";

export async function logout(req, res) {
  await logoutUser(req.cookies?.[REFRESH_COOKIE]);
  clearAuthCookies(res);
  return res.status(200).json({ success: true, message: "Logged out" });
}
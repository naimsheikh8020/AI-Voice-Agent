import { logoutUser } from "../../services/auth/logout.service.js";
import { REFRESH_COOKIE, clearAuthCookies } from "../../utils/cookie.util.js";
import { sendResponse } from "../../utils/response.util.js";

export async function logout(req, res) {
  try {
    await logoutUser(req.cookies?.[REFRESH_COOKIE]);
    clearAuthCookies(res);
    return sendResponse(res, 200, { message: "Logged out" });
  } catch (err) {
    return sendResponse(res, 500, null, err);
  }
}
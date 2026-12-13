import { loginUser } from "../../services/auth/login.service.js";
import { setAuthCookies } from "../../utils/cookie.util.js";
import { sendResponse } from "../../utils/response.util.js";

export async function login(req, res) {
  try {
    const { user, accessToken, refreshToken } = await loginUser(req.body);
    setAuthCookies(res, accessToken, refreshToken);
    return sendResponse(res, 200, { user });
  } catch (err) {
    return sendResponse(res, 500, null, err);
  }
}
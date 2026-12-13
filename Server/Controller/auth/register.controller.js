import { registerUser } from "../../services/auth/register.service.js";
import { setAuthCookies } from "../../utils/cookie.util.js";
import { sendResponse } from "../../utils/response.util.js";

export async function register(req, res) {
  try {
    const { user, accessToken, refreshToken } = await registerUser(req.body);
    setAuthCookies(res, accessToken, refreshToken);
    return sendResponse(res, 201, { user });
  } catch (err) {
    return sendResponse(res, 500, null, err);
  }
}
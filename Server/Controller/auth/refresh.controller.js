import { rotateRefreshToken } from "../../services/auth/refresh.service.js";
import {
  REFRESH_COOKIE, setAuthCookies, clearAuthCookies,
} from "../../utils/cookie.util.js";
import { sendResponse } from "../../utils/response.util.js";

export async function refresh(req, res) {
  try {
    const { accessToken, refreshToken } =
      await rotateRefreshToken(req.cookies?.[REFRESH_COOKIE]);
    setAuthCookies(res, accessToken, refreshToken);
    return sendResponse(res, 200);
  } catch (err) {
    clearAuthCookies(res);
    return sendResponse(res, 500, null, err);
  }
}
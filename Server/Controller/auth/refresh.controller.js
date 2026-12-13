import { rotateRefreshToken } from "../../services/auth/refresh.service.js";
import {
  REFRESH_COOKIE, setAuthCookies, clearAuthCookies,
} from "../../utils/cookie.util.js";

export async function refresh(req, res) {
  try {
    const { accessToken, refreshToken } =
      await rotateRefreshToken(req.cookies?.[REFRESH_COOKIE]);
    setAuthCookies(res, accessToken, refreshToken);
    return res.status(200).json({ success: true });
  } catch (err) {
    clearAuthCookies(res); // ← this is the ONLY reason to keep try/catch
    throw err;             //   re-throw so errorHandler sends the response
  }
}
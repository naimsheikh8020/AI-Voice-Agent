const isProd = process.env.NODE_ENV === "production";

export const ACCESS_COOKIE  = "accessToken";
export const REFRESH_COOKIE = "refreshToken";
export const REFRESH_PATH   = "/api/auth/refresh";

const base = { httpOnly: true, secure: isProd, sameSite: "strict" };

export function setAuthCookies(res, accessToken, refreshToken) {
  res.cookie(ACCESS_COOKIE, accessToken, {
    ...base, maxAge: 15 * 60 * 1000, path: "/",
  });
  res.cookie(REFRESH_COOKIE, refreshToken, {
    ...base, maxAge: 7 * 24 * 60 * 60 * 1000, path: REFRESH_PATH,
  });
}

export function clearAuthCookies(res) {
  res.clearCookie(ACCESS_COOKIE,  { path: "/" });
  res.clearCookie(REFRESH_COOKIE, { path: REFRESH_PATH });
}
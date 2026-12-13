import User from "../models/user.model.js";
import { verifyAccessToken } from "../utils/token.util.js";
import { ACCESS_COOKIE } from "../utils/cookie.util.js";

export async function requireAuth(req, res, next) {
  const token = req.cookies?.[ACCESS_COOKIE];
  if (!token) {
    return res.status(401).json({ success: false, message: "Not logged in" });
  }

  try {
    const { userId } = verifyAccessToken(token);
    const user = await User.findById(userId).lean();
    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
}
import User from "../../Models/user.model.js";
import { verifyRefreshToken } from "../../utils/token.util.js";

export async function logoutUser(refreshToken) {
  if (!refreshToken) return;
  try {
    const { userId } = verifyRefreshToken(refreshToken);
    await User.findByIdAndUpdate(userId, {
      $set: { refreshTokenHash: null, refreshTokenExpiresAt: null },
    });
  } catch {
    // invalid/expired — nothing to revoke
  }
}
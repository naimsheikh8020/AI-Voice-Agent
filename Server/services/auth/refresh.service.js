import User from "../../models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import {
  signAccessToken, signRefreshToken, verifyRefreshToken, refreshExpiresAt,
} from "../../utils/token.util.js";
import { hashWithSalt, verifyWithSalt } from "../../utils/crypto.util.js";

export async function rotateRefreshToken(oldToken) {
  if (!oldToken) throw new AppError("No refresh token", 401);

  let payload;
  try {
    payload = verifyRefreshToken(oldToken);
  } catch {
    throw new AppError("Invalid refresh token", 401);
  }

  const user = await User.findById(payload.userId)
    .select("+refreshTokenHash +refreshTokenExpiresAt");

  if (!user || !user.refreshTokenHash) throw new AppError("Session not found", 401);
  if (user.refreshTokenExpiresAt < new Date()) throw new AppError("Session expired", 401);

  if (!verifyWithSalt(oldToken, user.refreshTokenHash)) {
    user.refreshTokenHash = null;
    user.refreshTokenExpiresAt = null;
    await user.save();
    throw new AppError("Refresh token revoked", 401);
  }

  const accessToken  = signAccessToken(user._id.toString());
  const refreshToken = signRefreshToken(user._id.toString());

  user.refreshTokenHash      = hashWithSalt(refreshToken);
  user.refreshTokenExpiresAt = refreshExpiresAt();
  await user.save();

  return { accessToken, refreshToken };
}
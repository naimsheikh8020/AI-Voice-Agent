import User from "../../models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import {
  isValidEmail, isValidPassword, isValidName, hashPassword,
} from "../../utils/validate.util.js";
import { signAccessToken, signRefreshToken, refreshExpiresAt } from "../../utils/token.util.js";
import { hashWithSalt } from "../../utils/crypto.util.js";

export async function registerUser({ name, email, password }) {
  if (!isValidName(name))         throw new AppError("Name must be at least 2 characters", 400);
  if (!isValidEmail(email))       throw new AppError("Invalid email", 400);
  if (!isValidPassword(password)) throw new AppError("Password must be at least 8 characters", 400);

  const cleanEmail = email.toLowerCase().trim();
  const existing = await User.findOne({ email: cleanEmail }).lean();
  if (existing) throw new AppError("Email already registered", 409);

  const passwordHash = await hashPassword(password);
  const user = await User.create({ name: name.trim(), email: cleanEmail, passwordHash });

  return issueTokens(user);
}

// Shared helper — login.service.js also uses this
export async function issueTokens(user) {
  const accessToken  = signAccessToken(user._id.toString());
  const refreshToken = signRefreshToken(user._id.toString());

  user.refreshTokenHash      = hashWithSalt(refreshToken);
  user.refreshTokenExpiresAt = refreshExpiresAt();
  await user.save();

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      plan: user.plan,
      isSetUpComplete: user.isSetUpComplete,
    },
    accessToken,
    refreshToken,
  };
}
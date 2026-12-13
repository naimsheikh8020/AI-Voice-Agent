import User from "../../models/user.model.js";
import { AppError } from "../../errors/AppError.js";
import { isValidEmail, checkPassword } from "../../utils/validate.util.js";
import { issueTokens } from "./register.service.js";

export async function loginUser(credentials = {}) {
  const { email, password } = credentials ?? {};

  if (!isValidEmail(email) || !password) {
    throw new AppError("Invalid email or password", 401);
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() })
    .select("+passwordHash");

  if (!user) throw new AppError("Invalid email or password", 401);

  const ok = await checkPassword(password, user.passwordHash);
  if (!ok) throw new AppError("Invalid email or password", 401);

  return issueTokens(user);
}
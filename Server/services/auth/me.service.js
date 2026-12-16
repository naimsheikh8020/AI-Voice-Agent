import User from "../../Models/user.model.js";

export async function getCurrentUser(userId) {
  return User.findById(userId).lean();
}
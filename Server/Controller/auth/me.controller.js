import { getCurrentUser } from "../../services/auth/me.service.js";
import { sendResponse } from "../../utils/response.util.js";

export async function me(req, res) {
  try {
    const user = await getCurrentUser(req.user._id);
    if (!user) {
      return sendResponse(res, 404, { message: "User not found" });
    }
    return sendResponse(res, 200, { user });
  } catch (err) {
    return sendResponse(res, 500, null, err);
  }
}
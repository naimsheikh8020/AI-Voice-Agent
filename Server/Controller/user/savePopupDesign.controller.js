import { savePopupDesign } from "../../services/user/saveAssistant.service.js";   // 👈 correct filename
// or wherever you actually placed savePopupDesign

export async function savePopupDesignController(req, res, next) {
  try {
    const userId = req.user?.id ?? req.user?._id ?? req.userId;
    const result = await savePopupDesign(userId, req.body);
    res.status(200).json({
      success: true,
      message: "Popup design saved",
      ...result,
    });
  } catch (error) {
    next(error);
  }
}
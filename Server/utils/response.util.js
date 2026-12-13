import { AppError } from "../errors/AppError.js";

/**
 * One place for every controller's response shape.
 *
 * Success:  sendResponse(res, 200, { user })
 * AppError: sendResponse(res, 400, null, err)   ← status comes from err
 * Unknown:  sendResponse(res, 500, null, err)   ← logged, generic message
 */
export function sendResponse(res, status, data = null, err = null) {
  // Error path
  if (err) {
    const errorDetails = err instanceof Error ? err.stack : String(err);
    console.error("Request error:", errorDetails);
    if (err instanceof AppError) {
      return res.status(err.status).json({
        success: false,
        message: err.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }

  // Success path
  return res.status(status).json({
    success: true,
    ...(data ?? {}),
  });
}
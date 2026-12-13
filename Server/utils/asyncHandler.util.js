/**
 * Wraps an async controller so any thrown error goes to Express's error handler.
 *
 * Without this: an error inside an async function becomes an unhandled rejection
 * and the request hangs until timeout.
 *
 * With this: the error lands in middleware/errorHandler.js automatically.
 */
export function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}
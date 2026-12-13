import express from "express";
import { rateLimit } from "express-rate-limit";

import { register } from "../Controller/auth/register.controller.js";
import { login }    from "../Controller/auth/login.controller.js";
import { refresh }  from "../Controller/auth/refresh.controller.js";
import { logout }   from "../Controller/auth/logout.controller.js";
import { me }       from "../Controller/auth/me.controller.js";
import { requireAuth } from "../Middleware/requireAuth.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { forgotPassword } from "../Controller/auth/forgotPassword.controller.js";
import { resetPasswordController } from "../Controller/auth/resetPassword.controller.js";

const router = express.Router();

const authLimiter = rateLimit({ windowMs: 60_000, max: 20 });

router.post("/register", authLimiter, asyncHandler(register));
router.post("/login",    authLimiter, asyncHandler(login));
router.post("/refresh",  authLimiter, asyncHandler(refresh));
router.post("/logout",   asyncHandler(logout));
router.get( "/me",       requireAuth, asyncHandler(me));
router.post("/forgot-password", authLimiter, asyncHandler(forgotPassword));
router.post("/reset-password",   authLimiter, asyncHandler(resetPasswordController));

export default router;
import express from "express";
import { rateLimit } from "express-rate-limit";

import { register } from "../Controller/auth/register.controller.js";
import { login }    from "../Controller/auth/login.controller.js";
import { refresh }  from "../Controller/auth/refresh.controller.js";
import { logout }   from "../Controller/auth/logout.controller.js";
import { me }       from "../Controller/auth/me.controller.js";
import { requireAuth } from "../Middleware/requireAuth.js";

const router = express.Router();

const authLimiter = rateLimit({ windowMs: 60_000, max: 20 });

router.post("/register", authLimiter, register);
router.post("/login",    authLimiter, login);
router.post("/refresh",  authLimiter, refresh);
router.post("/logout",   logout);
router.get( "/me",       requireAuth, me);

export default router;
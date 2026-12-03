import express from "express";
import { register } from "#root/modules/v1/auth/auth.controller.js";
import isAuthenticated from "#root/middlewares/authentication/isAuthenticated.middleware.js";
import { strictLimiter, limiter } from "#root/middlewares/system/rateLimiters.js";
import { registerSchema } from "#root/modules/v1/auth/auth.validator.js";
import validate from "#root/middlewares/validate.middleware.js";
const router = express.Router();
router.use(strictLimiter);
router.post("/register", isAuthenticated, validate(registerSchema), register);
export default router;
//# sourceMappingURL=auth.routes.js.map
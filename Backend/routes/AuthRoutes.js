import express from "express";

import { register, login, getMe, updateMe, changePassword } from "../controllers/Auth/auth_controller.js";
import { protect } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { loginLimiter, registerLimiter } from "../middleware/rateLimiter.js";
import {
    registerSchema,
    loginSchema,
    updateProfileSchema,
    changePasswordSchema,
} from "../validators/authValidator.js";

const router = express.Router();

router.post("/register", registerLimiter, validateBody(registerSchema), register);
router.post("/login", loginLimiter, validateBody(loginSchema), login);
router.get("/me", protect, getMe);
router.put("/me", protect, validateBody(updateProfileSchema), updateMe);
router.put("/password", protect, validateBody(changePasswordSchema), changePassword);

export default router;

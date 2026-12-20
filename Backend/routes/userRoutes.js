
import express from "express";
import { adminOnly, protect, selfOrAdmin } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";

import {
    addUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} from "../controllers/User/add_user.js";

const router = express.Router();

router.post("/", protect, adminOnly, addUser);
router.get("/", protect, adminOnly, getAllUsers);
router.get("/:id", protect, selfOrAdmin, validateObjectId(), getUserById);
router.put("/:id", protect, selfOrAdmin, validateObjectId(), updateUser);
router.delete("/:id", protect, adminOnly, validateObjectId(), deleteUser);

export default router;

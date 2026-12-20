
import express from "express";
import { adminOnly, protect } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";

import {
    addCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} from "../controllers/Category/add_category.js";

const router = express.Router();

router.post("/", protect, adminOnly, addCategory);
router.get("/", getAllCategories);
router.get("/:id", validateObjectId(), getCategoryById);
router.put("/:id", protect, adminOnly, validateObjectId(), updateCategory);
router.delete("/:id", protect, adminOnly, validateObjectId(), deleteCategory);

export default router;

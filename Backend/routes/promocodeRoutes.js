
import express from "express";
import { adminOnly, protect } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";

import {
    addPromoCode,
    getAllPromoCodes,
    getPromoCodeById,
    updatePromoCode,
    deletePromoCode
} from "../controllers/Promo Code/add_promocode.js";

const router = express.Router();

router.post("/", protect, adminOnly, addPromoCode);
router.get("/", protect, adminOnly, getAllPromoCodes);
router.get("/:id", protect, adminOnly, validateObjectId(), getPromoCodeById);
router.put("/:id", protect, adminOnly, validateObjectId(), updatePromoCode);
router.delete("/:id", protect, adminOnly, validateObjectId(), deletePromoCode);

export default router;

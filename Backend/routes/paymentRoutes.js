
import express from "express";
import { adminOnly, ownerOrAdmin, protect, setOwner } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";
import Payment from "../model/Payment.js";

import {
    addPayment,
    getAllPayments,
    getPaymentById,
    updatePayment,
    deletePayment
} from "../controllers/Payment/add_payment.js";

const router = express.Router();

router.post("/", protect, setOwner(), addPayment);
router.get("/", protect, adminOnly, getAllPayments);
router.get("/:id", protect, validateObjectId(), ownerOrAdmin(Payment), getPaymentById);
router.put("/:id", protect, adminOnly, validateObjectId(), updatePayment);
router.delete("/:id", protect, adminOnly, validateObjectId(), deletePayment);

export default router;

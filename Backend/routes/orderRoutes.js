
import express from "express";
import { adminOnly, ownerOrAdmin, protect, setOwner } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";
import Order from "../model/Order.js";

import {
    addOrder,
    getAllOrders,
    getOrderById,
    updateOrder,
    deleteOrder
} from "../controllers/Order/add_order.js";

const router = express.Router();

router.post("/", protect, setOwner(), addOrder);
router.get("/", protect, adminOnly, getAllOrders);
router.get("/:id", protect, validateObjectId(), ownerOrAdmin(Order), getOrderById);
router.put("/:id", protect, adminOnly, validateObjectId(), updateOrder);
router.delete("/:id", protect, adminOnly, validateObjectId(), deleteOrder);

export default router;

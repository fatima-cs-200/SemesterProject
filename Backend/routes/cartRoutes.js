
import express from "express";
import { adminOnly, ownerOrAdmin, protect, setOwner } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";
import Cart from "../model/Cart.js";

import {
    addCart,
    getAllCarts,
    getCartById,
    updateCart,
    deleteCart
} from "../controllers/Cart/add_cart.js";

const router = express.Router();

router.post("/", protect, setOwner(), addCart);
router.get("/", protect, adminOnly, getAllCarts);
router.get("/:id", protect, validateObjectId(), ownerOrAdmin(Cart), getCartById);
router.put("/:id", protect, validateObjectId(), ownerOrAdmin(Cart), updateCart);
router.delete("/:id", protect, validateObjectId(), ownerOrAdmin(Cart), deleteCart);

export default router;

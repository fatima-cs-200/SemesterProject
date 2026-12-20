
import express from "express";
import { adminOnly, ownerOrAdmin, protect, setOwner } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";
import Wishlist from "../model/Wishlist.js";

import {
    addWishlist,
    getAllWishlists,
    getWishlistById,
    updateWishlist,
    deleteWishlist
} from "../controllers/WishList/add_wishlist.js";

const router = express.Router();

router.post("/", protect, setOwner(), addWishlist);
router.get("/", protect, adminOnly, getAllWishlists);
router.get("/:id", protect, validateObjectId(), ownerOrAdmin(Wishlist), getWishlistById);
router.put("/:id", protect, validateObjectId(), ownerOrAdmin(Wishlist), updateWishlist);
router.delete("/:id", protect, validateObjectId(), ownerOrAdmin(Wishlist), deleteWishlist);

export default router;

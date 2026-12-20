
import express from "express";
import { ownerOrAdmin, protect, setOwner } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";
import Review from "../model/Review.js";

import {
    addReview,
    getAllReviews,
    getReviewById,
    updateReview,
    deleteReview
} from "../controllers/Review/add_review.js";

const router = express.Router();

router.post("/", protect, setOwner(), addReview);
router.get("/", getAllReviews);
router.get("/:id", validateObjectId(), getReviewById);
router.put("/:id", protect, validateObjectId(), ownerOrAdmin(Review), updateReview);
router.delete("/:id", protect, validateObjectId(), ownerOrAdmin(Review), deleteReview);

export default router;

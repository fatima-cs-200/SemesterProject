
import express from "express";
import { ownerOrAdmin, protect, setOwner } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";
import Outfit from "../model/Outfit.js";

import {
    addOutfit,
    getAllOutfits,
    getOutfitById,
    updateOutfit,
    deleteOutfit
} from "../controllers/Outfit/add_outfit.js";

const router = express.Router();

router.post("/", protect, setOwner(), addOutfit);
router.get("/", getAllOutfits);
router.get("/:id", validateObjectId(), getOutfitById);
router.put("/:id", protect, validateObjectId(), ownerOrAdmin(Outfit), updateOutfit);
router.delete("/:id", protect, validateObjectId(), ownerOrAdmin(Outfit), deleteOutfit);

export default router;

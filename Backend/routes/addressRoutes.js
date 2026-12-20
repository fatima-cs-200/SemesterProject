
import express from "express";
import { adminOnly, ownerOrAdmin, protect, setOwner } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";
import Address from "../model/Address.js";

import {
    addAddress,
    getAllAddresses,
    getAddressById,
    updateAddress,
    deleteAddress
} from "../controllers/Address/add_address.js";

const router = express.Router();

router.post("/", protect, setOwner(), addAddress);
router.get("/", protect, adminOnly, getAllAddresses);
router.get("/:id", protect, validateObjectId(), ownerOrAdmin(Address), getAddressById);
router.put("/:id", protect, validateObjectId(), ownerOrAdmin(Address), updateAddress);
router.delete("/:id", protect, validateObjectId(), ownerOrAdmin(Address), deleteAddress);

export default router;

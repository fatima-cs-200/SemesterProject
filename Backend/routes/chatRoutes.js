
import express from "express";
import { adminOnly, ownerOrAdmin, protect, setOwner } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";
import Chat from "../model/Chat.js";

import {
    addChat,
    getAllChats,
    getChatById,
    updateChat,
    deleteChat
} from "../controllers/Chat/add_chat.js";

const router = express.Router();

router.post("/", protect, setOwner(), addChat);
router.get("/", protect, adminOnly, getAllChats);
router.get("/:id", protect, validateObjectId(), ownerOrAdmin(Chat), getChatById);
router.put("/:id", protect, validateObjectId(), ownerOrAdmin(Chat), updateChat);
router.delete("/:id", protect, validateObjectId(), ownerOrAdmin(Chat), deleteChat);

export default router;


import express from "express";
import { adminOnly, ownerOrAdmin, protect } from "../middleware/auth.js";
import { validateObjectId } from "../middleware/validate.js";
import Notification from "../model/Notification.js";

import {
    addNotification,
    getAllNotifications,
    getNotificationById,
    updateNotification,
    deleteNotification
} from "../controllers/Notification/add_notification.js";

const router = express.Router();

router.post("/", protect, adminOnly, addNotification);
router.get("/", protect, adminOnly, getAllNotifications);
router.get("/:id", protect, validateObjectId(), ownerOrAdmin(Notification), getNotificationById);
router.put("/:id", protect, validateObjectId(), ownerOrAdmin(Notification), updateNotification);
router.delete("/:id", protect, validateObjectId(), ownerOrAdmin(Notification), deleteNotification);

export default router;

import express from "express";
import { getGuests, getGuestById, createGuest, updateGuest, deleteGuest } from "../controllers/guestController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", authMiddleware, adminMiddleware, getGuests);
router.get("/:id", authMiddleware, adminMiddleware, getGuestById);
router.post("/", authMiddleware, adminMiddleware, createGuest);
router.put("/:id", authMiddleware, adminMiddleware, updateGuest);
router.delete("/:id", authMiddleware, adminMiddleware, deleteGuest);

export default router;

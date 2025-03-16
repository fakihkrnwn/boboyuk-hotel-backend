import express from "express";
import { getGuests, getGuestById, createGuest, updateGuest, deleteGuest } from "../controllers/guestController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", authMiddleware, getGuests);
router.get("/:id", authMiddleware, getGuestById);
router.post("/", authMiddleware, createGuest);
router.put("/:id", authMiddleware, updateGuest);
router.delete("/:id", authMiddleware, deleteGuest);

export default router;

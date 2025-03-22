import express from "express";
import { getGuests, getGuestById, createGuest, updateGuest, deleteGuest, getGuestHistory, findGuestByIdCard } from "../controllers/guestController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", getGuests);
router.get("/history", getGuestHistory);
router.get("/:id", getGuestById);
router.get("/find/:idCardNumber", findGuestByIdCard);
router.post("/", createGuest);
router.put("/:id", updateGuest);
router.delete("/:id", deleteGuest);

export default router;

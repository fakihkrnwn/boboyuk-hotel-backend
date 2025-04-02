import express from "express";
import { getGuests, getGuestById, createGuest, updateGuest, deleteGuest, getGuestHistory, findGuestByIdCard } from "../controllers/guestController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", authMiddleware, adminMiddleware, getGuests); //check
router.get("/history", authMiddleware, adminMiddleware, getGuestHistory); //CHECK
// router.get("/:id", getGuestById);
router.get("/find/:idCardNumber", authMiddleware, adminMiddleware, findGuestByIdCard); //CHECK
router.post("/", createGuest); // CHECK USER CAN CREATE
router.put("/:id", authMiddleware, adminMiddleware, updateGuest); // CHECK
// router.delete("/:id", deleteGuest);

export default router;

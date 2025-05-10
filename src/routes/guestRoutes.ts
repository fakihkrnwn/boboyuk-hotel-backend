import express from "express";
import { getGuests, getGuestById, createGuest, updateGuest, deleteGuest, getGuestHistory, findGuestByIdCard } from "../controllers/guestController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", authMiddleware, getGuests); //check
router.get("/history", authMiddleware, getGuestHistory); //CHECK
// router.get("/:id", getGuestById);
router.get("/find/:idCardNumber", authMiddleware, findGuestByIdCard); //CHECK
router.post("/", authMiddleware, createGuest); // CHECK USER CAN CREATE
router.put("/:id", authMiddleware, updateGuest); // CHECK
// router.delete("/:id", deleteGuest);

export default router;

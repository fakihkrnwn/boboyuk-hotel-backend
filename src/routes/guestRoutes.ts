import express from "express";
import { getGuests, getGuestById, createGuest, updateGuest, deleteGuest, getGuestHistory, findGuestByIdCard } from "../controllers/guestController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", getGuests); //check
router.get("/history", getGuestHistory); //check
// router.get("/:id", getGuestById);
router.get("/find/:idCardNumber", findGuestByIdCard); //check
router.post("/", createGuest); //check
// router.put("/:id", updateGuest);
// router.delete("/:id", deleteGuest);

export default router;

import express from "express";
import { getReservations, getReservationById, createReservation, updateReservation, deleteReservation, updateReservationStatus } from "../controllers/reservationController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", authMiddleware, getReservations);
router.get("/:id", authMiddleware, getReservationById);
router.post("/", authMiddleware, createReservation);
router.put("/:id", authMiddleware, updateReservation);
router.delete("/:id", authMiddleware, deleteReservation);
router.patch("/:id/status", authMiddleware, updateReservationStatus);

export default router;

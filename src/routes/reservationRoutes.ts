import express from "express";
import { getAllReservations, getReservationById, createReservation, updateReservation, deleteReservation } from "../controllers/reservationController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", authMiddleware, getAllReservations); // Ambil semua reservasi
router.get("/:id", authMiddleware, getReservationById); // Ambil reservasi berdasarkan ID
router.post("/", authMiddleware, createReservation); // Buat reservasi baru
router.put("/:id", authMiddleware, updateReservation); // Update reservasi
router.delete("/:id", authMiddleware, deleteReservation); // Hapus reservasi

export default router;

import express from "express";
import { getAllReservations, getCheckInToday, getGuestStatsLast7Days, getReservationById, createReservation, updateReservation, updateReservationStatus, deleteReservation } from "../controllers/reservationController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

// 🔹 GET Routes (Ambil Data)
router.get("/", authMiddleware, getAllReservations); // Ambil semua reservasi CHECK
router.get("/checkin-today", authMiddleware, getCheckInToday); // Ambil tamu yang check-in hari ini CHECK
router.get("/guest-stats", authMiddleware, getGuestStatsLast7Days); // Statistik tamu 7 hari terakhir CHECK
router.get("/:id", authMiddleware, getReservationById); // Ambil reservasi berdasarkan ID CHECK

// 🔹 POST Routes (Tambah Data)
router.post("/", authMiddleware, createReservation); // Buat reservasi baru CHECK USER CAN CREATE RESERVATION HIMSELF

// 🔹 PUT Routes (Update Data)
router.put("/:id/status", authMiddleware, updateReservationStatus); // Update status reservasi (misalnya Check In, Check Out) CHECK
router.put("/:id", authMiddleware, updateReservation); // Update reservasi (misalnya ubah tanggal check-in/check-out) CHECK

// 🔹 DELETE Routes (Hapus Data)
router.delete("/:id", authMiddleware, deleteReservation); // Hapus reservasi

export default router;

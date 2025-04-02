import express from "express";
import { getAllReservations, getCheckInToday, getGuestStatsLast7Days, getReservationById, createReservation, updateReservation, updateReservationStatus, deleteReservation } from "../controllers/reservationController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

// 🔹 GET Routes (Ambil Data)
router.get("/", authMiddleware, adminMiddleware, getAllReservations); // Ambil semua reservasi CHECK
router.get("/checkin-today", authMiddleware, adminMiddleware, getCheckInToday); // Ambil tamu yang check-in hari ini CHECK
router.get("/guest-stats", authMiddleware, adminMiddleware, getGuestStatsLast7Days); // Statistik tamu 7 hari terakhir CHECK
router.get("/:id", authMiddleware, adminMiddleware, getReservationById); // Ambil reservasi berdasarkan ID CHECK

// 🔹 POST Routes (Tambah Data)
router.post("/", createReservation); // Buat reservasi baru CHECK USER CAN CREATE RESERVATION HIMSELF

// 🔹 PUT Routes (Update Data)
router.put("/:id/status", authMiddleware, adminMiddleware, updateReservationStatus); // Update status reservasi (misalnya Check In, Check Out) CHECK
router.put("/:id", authMiddleware, adminMiddleware, updateReservation); // Update reservasi (misalnya ubah tanggal check-in/check-out) CHECK

// 🔹 DELETE Routes (Hapus Data)
router.delete("/:id", authMiddleware, adminMiddleware, deleteReservation); // Hapus reservasi

export default router;

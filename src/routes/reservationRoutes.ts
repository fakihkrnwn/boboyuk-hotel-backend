import express from "express";
import {
  getAllReservations,
  getCheckInToday,
  getGuestStatsLast7Days,
  getReservationById,
  getInvoiceByReservationId,
  getReservationPaymentDetails,
  createReservation,
  updateReservation,
  updateReservationStatus,
  addGuestToReservation,
  deleteReservation,
} from "../controllers/reservationController";
import {} from "../middleware/authMiddleware";

const router = express.Router();

// 🔹 GET Routes (Ambil Data)
router.get("/", getAllReservations); // Ambil semua reservasi
router.get("/checkin-today", getCheckInToday); // Ambil tamu yang check-in hari ini
router.get("/guest-stats", getGuestStatsLast7Days); // Statistik tamu 7 hari terakhir
router.get("/:id", getReservationById); // Ambil reservasi berdasarkan ID
router.get("/:id/invoice", getInvoiceByReservationId); // Ambil invoice reservasi
router.get("/:id/payment", getReservationPaymentDetails); // Detail pembayaran reservasi

// 🔹 POST Routes (Tambah Data)
router.post("/", createReservation); // Buat reservasi baru
router.post("/:id/guest", addGuestToReservation); // Tambah tamu ke reservasi

// 🔹 PUT Routes (Update Data)
router.put("/:id/status", updateReservationStatus); // Update status reservasi (misalnya Check In, Check Out)
router.put("/:id", updateReservation); // Update reservasi (misalnya ubah tanggal check-in/check-out)

// 🔹 DELETE Routes (Hapus Data)
router.delete("/:id", deleteReservation); // Hapus reservasi

export default router;

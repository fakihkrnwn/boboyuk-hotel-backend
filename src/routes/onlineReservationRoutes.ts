import express from "express";
import { createOnlineReservation, payOnlineReservation, getOnlineReservations, getOnlineReservationById, confirmOnlineReservation } from "../controllers/onlineReservationController";

const router = express.Router();

// ✅ Buat reservasi online
router.post("/", createOnlineReservation);

// ✅ Ambil semua reservasi online (untuk admin)
router.get("/", getOnlineReservations);

// ✅ Ambil detail reservasi online berdasarkan ID
router.get("/:id", getOnlineReservationById);

// ✅ Proses pembayaran reservasi online
router.post("/:id/pay", payOnlineReservation);

// ✅ Konfirmasi reservasi online menjadi reservasi utama (admin)
router.post("/:id/confirm", confirmOnlineReservation);

export default router;

// src/routes/roomRoutes.ts
import express from "express";
import { getRooms, createRoom, updateRoomStatus, deleteRoom } from "../controllers/roomController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

// router.get("/", getRooms); // Semua user bisa melihat daftar kamar
// router.post("/", createRoom); // Hanya admin yang bisa tambah kamar
// router.put("/:id", updateRoom); // Admin update kamar
// router.delete("/:id", deleteRoom); // Admin hapus kamar
router.get("/", getRooms); // Semua user bisa melihat daftar kamar
router.post("/", createRoom); // Hanya admin yang bisa tambah kamar
router.patch("/:id", updateRoomStatus);
// router.put("/:id", updateRoom); // Admin update kamar
router.delete("/:id", deleteRoom); // Admin hapus kamar

export default router;

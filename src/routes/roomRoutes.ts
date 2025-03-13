// src/routes/roomRoutes.ts
import express from "express";
import { getRooms, createRoom, updateRoom, deleteRoom } from "../controllers/roomController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", getRooms); // Semua user bisa melihat daftar kamar
router.post("/", authMiddleware, adminMiddleware, createRoom); // Hanya admin yang bisa tambah kamar
router.put("/:id", authMiddleware, adminMiddleware, updateRoom); // Admin update kamar
router.delete("/:id", authMiddleware, adminMiddleware, deleteRoom); // Admin hapus kamar

export default router;

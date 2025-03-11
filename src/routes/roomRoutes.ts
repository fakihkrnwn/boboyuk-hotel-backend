import express from "express";
import { getRooms, getRoomById, createRoom, updateRoom, deleteRoom } from "../controllers/roomController";

const router = express.Router();

router.get("/", getRooms); // Get all rooms
router.get("/:id", getRoomById); // Get room by ID
router.post("/", createRoom); // Create new room
router.put("/:id", updateRoom); // Update room
router.delete("/:id", deleteRoom); // Delete room

export default router;

// src/routes/roomRoutes.ts
import express from "express";
import { getRooms, createRoom, updateRoomStatus, deleteRoom } from "../controllers/roomController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", getRooms);
router.post("/", authMiddleware, adminMiddleware, createRoom);
router.patch("/:id", updateRoomStatus); // issue: there is request from user, request patch to /:id for online booking feature.
router.delete("/:id", authMiddleware, adminMiddleware, deleteRoom);

export default router;

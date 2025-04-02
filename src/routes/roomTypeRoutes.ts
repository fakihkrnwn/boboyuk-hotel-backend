import express from "express";
import { getRoomTypes, createRoomType, updateRoomType, deleteRoomType } from "../controllers/roomTypeController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", getRoomTypes);
router.post("/", authMiddleware, adminMiddleware, createRoomType);
router.put("/:id", authMiddleware, adminMiddleware, updateRoomType);
router.delete("/:id", authMiddleware, adminMiddleware, deleteRoomType);

export default router;

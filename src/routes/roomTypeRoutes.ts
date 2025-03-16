import express from "express";
import { getRoomTypes, getRoomTypeById, createRoomType, updateRoomType, deleteRoomType } from "../controllers/roomTypeController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/", authMiddleware, getRoomTypes);
router.get("/:id", authMiddleware, getRoomTypeById);
router.post("/", authMiddleware, createRoomType);
router.put("/:id", authMiddleware, updateRoomType);
router.delete("/:id", authMiddleware, deleteRoomType);

export default router;

import express from "express";
import { getRoomTypes, getRoomTypeById, createRoomType, updateRoomType, deleteRoomType } from "../controllers/roomTypeController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

// router.get("/", getRoomTypes);
// router.get("/:id", getRoomTypeById);
// router.post("/", createRoomType);
// router.put("/:id", updateRoomType);
// router.delete("/:id", deleteRoomType);
router.get("/", authMiddleware, getRoomTypes);
router.get("/:id", authMiddleware, getRoomTypeById);
router.post("/", authMiddleware, createRoomType);
router.put("/:id", authMiddleware, updateRoomType);
router.delete("/:id", authMiddleware, deleteRoomType);

export default router;

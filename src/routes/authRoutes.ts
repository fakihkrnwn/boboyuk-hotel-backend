import express from "express";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";
import { login, register } from "../controllers/authController";

const router = express.Router();

router.post("/register", authMiddleware, adminMiddleware, register);
// router.post("/register", register);
router.post("/login", login);

export default router;

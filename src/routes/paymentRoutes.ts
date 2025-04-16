import express from "express";
import { createPayment, getPayments, getPaymentById, updatePaymentStatus, deletePayment } from "../controllers/paymentController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

// router.post("/", authMiddleware, createPayment);
// router.get("/", authMiddleware, getPayments);
// router.get("/:id", authMiddleware, getPaymentById);
// router.patch("/:id", authMiddleware, updatePaymentStatus);
// router.delete("/:id", authMiddleware, deletePayment);

router.post("/", createPayment); // CHECK USER CAN CREATE PAYMENT
router.get("/", authMiddleware, adminMiddleware, getPayments);
// router.get("/:id", getPaymentById);
router.patch("/:id", authMiddleware, adminMiddleware, updatePaymentStatus); // CHECK
// router.delete("/:id", deletePayment);

export default router;

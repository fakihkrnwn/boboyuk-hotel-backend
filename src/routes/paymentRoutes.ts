import express from "express";
import { createPayment, getPayments, getPaymentById, updatePaymentStatus, deletePayment } from "../controllers/paymentController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

// router.post("/", authMiddleware, createPayment);
// router.get("/", authMiddleware, getPayments);
// router.get("/:id", authMiddleware, getPaymentById);
// router.patch("/:id", authMiddleware, updatePaymentStatus);
// router.delete("/:id", authMiddleware, deletePayment);

router.post("/", createPayment);
router.get("/", getPayments);
// router.post("/online-reservation", createOnlineReservation);
router.get("/:id", getPaymentById);
router.patch("/:id", updatePaymentStatus);
router.delete("/:id", deletePayment);

export default router;

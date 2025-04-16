import express from "express";
import { sendPaymentConfirmation } from "../controllers/emailController";

const router = express.Router();

router.post("/send-payment-confirmation", sendPaymentConfirmation);

export default router;

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import roomRoutes from "./routes/roomRoutes";
import guestRoutes from "./routes/guestRoutes";

import reservationRoutes from "./routes/reservationRoutes";
import transactionRoutes from "./routes/transactionRoutes";
import authRoutes from "./routes/authRoutes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use("/api/rooms", roomRoutes);
// app.use("/api/guests", guestRoutes);
// app.use("/api/reservations", reservationRoutes);
// app.use("/api/transactions", transactionRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Hotel Management API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

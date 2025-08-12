import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import roomRoutes from "./routes/roomRoutes";
import guestRoutes from "./routes/guestRoutes";

import reservationRoutes from "./routes/reservationRoutes";
import paymentRoutes from "./routes/paymentRoutes";
import authRoutes from "./routes/authRoutes";
import reportRoutes from "./routes/reportRoutes";
import roomTypeRoutes from "./routes/roomTypeRoutes";
// import onlineReservationRoutes from "./routes/onlineReservationRoutes"; // ✅ Import rute baru
import emailRoutes from "./routes/emailRoutes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:3000", // Ubah sesuai dengan frontend
    credentials: true, // Penting agar cookies bisa dikirim
    methods: ["GET", "POST", "PUT", "DELETE"], // Pastikan metode yang diperlukan diizinkan
    allowedHeaders: ["Content-Type", "Authorization"], // Izinkan header yang dibutuhkan
  })
);

app.use("/api/rooms", roomRoutes);
app.use("/api/room-types", roomTypeRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/guests", guestRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/email", emailRoutes);

// app.use("/api/online-reservations", onlineReservationRoutes); // ✅ Tambahkan rute baru

app.get("/", (req, res) => {
  res.send("Hotel Management API is running");
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

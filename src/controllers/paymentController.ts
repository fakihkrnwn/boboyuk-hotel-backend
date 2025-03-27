import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ✅ Buat pembayaran baru
export const createPayment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { reservationId, amount, paymentMethod, notes } = req.body;
    console.log("Received payment data:", req.body); // ✅ Tambahkan log

    // Cek apakah reservasi ada
    // const reservation = await prisma.reservation.findUnique({
    //   where: { id: reservationId },
    // });

    // // if (!reservation) {
    // //   res.status(404).json({ message: "Reservasi tidak ditemukan" });
    // //   return;
    // // }

    // Buat pembayaran baru
    const payment = await prisma.payment.create({
      data: {
        reservationId: reservationId || null, // Biarkan null jika untuk OnlineReservation
        amount,
        paymentMethod: paymentMethod || "OTHER", // ✅ Pastikan tidak `null`
        notes: notes || "",
        date: new Date(),
        status: "PENDING",
      },
    });

    res.status(201).json(payment);
  } catch (error) {
    console.error("Error creating payment:", error);
    res.status(500).json({ message: "Gagal membuat pembayaran", error });
  }
};

// ✅ Dapatkan semua pembayaran
export const getPayments = async (_req: Request, res: Response) => {
  try {
    const payments = await prisma.payment.findMany({
      include: { reservation: true },
    });
    res.json(payments);
  } catch (error) {
    console.error("Error fetching payments:", error);
    res.status(500).json({ message: "Gagal mendapatkan pembayaran", error });
  }
};

// ✅ Dapatkan pembayaran berdasarkan ID
export const getPaymentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const payment = await prisma.payment.findUnique({
      where: { id },
      include: { reservation: true },
    });

    if (!payment) {
      res.status(404).json({ message: "Pembayaran tidak ditemukan" });
      return;
    }

    res.json(payment);
  } catch (error) {
    console.error("Error fetching payment:", error);
    res.status(500).json({ message: "Gagal mendapatkan pembayaran", error });
  }
};

// ✅ Update status pembayaran
export const updatePaymentStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["PENDING", "COMPLETED", "FAILED"];
    if (!validStatuses.includes(status)) {
      res.status(400).json({ message: "Status tidak valid" });
      return;
    }

    const updatedPayment = await prisma.payment.update({
      where: { id },
      data: { status },
    });

    res.json(updatedPayment);
  } catch (error) {
    console.error("Error updating payment status:", error);
    res.status(500).json({ message: "Gagal memperbarui status pembayaran", error });
  }
};

// ✅ Hapus pembayaran
export const deletePayment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.payment.delete({ where: { id } });

    res.json({ message: "Pembayaran berhasil dihapus" });
  } catch (error) {
    console.error("Error deleting payment:", error);
    res.status(500).json({ message: "Gagal menghapus pembayaran", error });
  }
};

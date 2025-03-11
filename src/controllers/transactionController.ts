import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Buat transaksi baru
export const createTransaction = async (req: Request, res: Response): Promise<void> => {
  const { reservationId, amount, paymentStatus } = req.body;

  if (!reservationId || !amount) {
    res.status(400).json({ error: "reservationId dan amount wajib diisi" });
    return;
  }

  try {
    const newTransaction = await prisma.transaction.create({
      data: {
        reservationId,
        amount,
        paymentStatus: paymentStatus || "pending",
      },
    });

    res.status(201).json(newTransaction);
  } catch (error) {
    console.error("Error creating transaction:", error);
    res.status(500).json({ error: "Gagal membuat transaksi" });
  }
};

// Ambil semua transaksi
export const getAllTransactions = async (req: Request, res: Response): Promise<void> => {
  try {
    const transactions = await prisma.transaction.findMany({
      include: { reservation: true },
    });

    res.json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).json({ error: "Gagal mengambil transaksi" });
  }
};

// Ambil transaksi berdasarkan ID
export const getTransactionById = async (req: Request, res: Response): Promise<void> => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "Format ID tidak valid" });
    return;
  }

  try {
    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: { reservation: true },
    });

    if (!transaction) {
      res.status(404).json({ error: "Transaksi tidak ditemukan" });
      return;
    }

    res.json(transaction);
  } catch (error) {
    console.error("Error fetching transaction:", error);
    res.status(500).json({ error: "Gagal mengambil transaksi" });
  }
};

// Update transaksi (misalnya status pembayaran)
export const updateTransaction = async (req: Request, res: Response): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  const { amount, paymentStatus } = req.body;

  if (isNaN(id)) {
    res.status(400).json({ error: "Format ID tidak valid" });
    return;
  }

  try {
    const updatedTransaction = await prisma.transaction.update({
      where: { id },
      data: {
        amount,
        paymentStatus,
      },
    });

    res.json(updatedTransaction);
  } catch (error) {
    console.error("Error updating transaction:", error);
    res.status(500).json({ error: "Gagal mengupdate transaksi" });
  }
};

// Hapus transaksi
export const deleteTransaction = async (req: Request, res: Response): Promise<void> => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "Format ID tidak valid" });
    return;
  }

  try {
    await prisma.transaction.delete({
      where: { id },
    });

    res.json({ message: "Transaksi berhasil dihapus" });
  } catch (error) {
    console.error("Error deleting transaction:", error);
    res.status(500).json({ error: "Gagal menghapus transaksi" });
  }
};

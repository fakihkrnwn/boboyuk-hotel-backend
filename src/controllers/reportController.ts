import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ✅ Buat laporan baru
export const createReport = async (req: Request, res: Response): Promise<void> => {
  try {
    const { reservationId, income, dailyReportDate } = req.body;

    // Cek apakah reservasi ada
    const reservation = await prisma.reservation.findUnique({
      where: { id: reservationId },
    });

    if (!reservation) {
      res.status(404).json({ message: "Reservasi tidak ditemukan" });
      return;
    }

    // Buat laporan baru
    const report = await prisma.report.create({
      data: {
        reservationId,
        income,
        dailyReportDate: new Date(dailyReportDate),
      },
    });

    res.status(201).json(report);
  } catch (error) {
    console.error("Error creating report:", error);
    res.status(500).json({ message: "Gagal membuat laporan", error });
  }
};

// ✅ Dapatkan semua laporan
export const getReports = async (_req: Request, res: Response) => {
  try {
    const reports = await prisma.report.findMany({
      include: { reservation: true },
    });
    res.json(reports);
  } catch (error) {
    console.error("Error fetching reports:", error);
    res.status(500).json({ message: "Gagal mendapatkan laporan", error });
  }
};

// ✅ Dapatkan laporan berdasarkan ID
export const getReportById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const report = await prisma.report.findUnique({
      where: { id },
      include: { reservation: true },
    });

    if (!report) {
      res.status(404).json({ message: "Laporan tidak ditemukan" });
      return;
    }

    res.json(report);
  } catch (error) {
    console.error("Error fetching report:", error);
    res.status(500).json({ message: "Gagal mendapatkan laporan", error });
  }
};

// ✅ Hapus laporan
export const deleteReport = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.report.delete({ where: { id } });

    res.json({ message: "Laporan berhasil dihapus" });
  } catch (error) {
    console.error("Error deleting report:", error);
    res.status(500).json({ message: "Gagal menghapus laporan", error });
  }
};

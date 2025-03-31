import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { startOfDay, endOfDay, startOfMonth, endOfMonth, parseISO } from "date-fns";

const prisma = new PrismaClient();

// ✅ Buat laporan baru
// export const createReport = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { reservationId, income, dailyReportDate } = req.body;

//     // Cek apakah reservasi ada
//     const reservation = await prisma.reservation.findUnique({
//       where: { id: reservationId },
//     });

//     if (!reservation) {
//       res.status(404).json({ message: "Reservasi tidak ditemukan" });
//       return;
//     }

//     // Buat laporan baru
//     const report = await prisma.report.create({
//       data: {
//         reservationId,
//         income,
//         dailyReportDate: new Date(dailyReportDate),
//       },
//     });

//     res.status(201).json(report);
//   } catch (error) {
//     console.error("Error creating report:", error);
//     res.status(500).json({ message: "Gagal membuat laporan", error });
//   }
// };

// // ✅ Dapatkan semua laporan
// export const getReports = async (_req: Request, res: Response) => {
//   try {
//     const reports = await prisma.report.findMany({
//       include: { reservation: true },
//     });
//     res.json(reports);
//   } catch (error) {
//     console.error("Error fetching reports:", error);
//     res.status(500).json({ message: "Gagal mendapatkan laporan", error });
//   }
// };

// // ✅ Dapatkan laporan berdasarkan ID
// export const getReportById = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;
//     const report = await prisma.report.findUnique({
//       where: { id },
//       include: { reservation: true },
//     });

//     if (!report) {
//       res.status(404).json({ message: "Laporan tidak ditemukan" });
//       return;
//     }

//     res.json(report);
//   } catch (error) {
//     console.error("Error fetching report:", error);
//     res.status(500).json({ message: "Gagal mendapatkan laporan", error });
//   }
// };

export const getReportSummary = async (req: Request, res: Response) => {
  try {
    const { date, month } = req.query;
    let startDate: Date;
    let endDate: Date;

    if (date) {
      // Laporan Harian
      const parsedDate = parseISO(date as string);
      startDate = startOfDay(parsedDate);
      endDate = endOfDay(parsedDate);
    } else if (month) {
      // Laporan Bulanan
      const parsedMonth = parseISO(`${month}-01`);
      startDate = startOfMonth(parsedMonth);
      endDate = endOfMonth(parsedMonth);
    } else {
      // Default ke hari ini
      const today = new Date();
      startDate = startOfDay(today);
      endDate = endOfDay(today);
    }

    // 🔹 Total Reservasi dalam periode
    const totalReservations = await prisma.reservation.count({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    // 🔹 Total Income (dari pembayaran sukses)
    const totalIncome = await prisma.payment.aggregate({
      _sum: {
        amount: true,
      },
      where: {
        status: "COMPLETED",
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    // 🔹 Tingkat Hunian (jumlah kamar yang terisi dibanding total kamar)
    const totalRooms = await prisma.room.count();
    const occupiedRooms = await prisma.room.count({
      where: {
        status: "OCCUPIED",
      },
    });

    const occupancyRate = totalRooms > 0 ? (occupiedRooms / totalRooms) * 100 : 0;

    // 🔹 Response JSON
    res.json({
      startDate,
      endDate,
      totalReservations,
      totalIncome: totalIncome._sum.amount || 0,
      occupancyRate: Math.round(occupancyRate),
    });
  } catch (error) {
    console.error("Error fetching report summary:", error);
    res.status(500).json({ message: "Gagal mendapatkan laporan", error });
  }
};

export const getReportList = async (req: Request, res: Response) => {
  try {
    const { date, month } = req.query;
    let startDate: Date;
    let endDate: Date;

    if (date) {
      // Laporan Harian
      const parsedDate = parseISO(date as string);
      startDate = startOfDay(parsedDate);
      endDate = endOfDay(parsedDate);
    } else if (month) {
      // Laporan Bulanan
      const parsedMonth = parseISO(`${month}-01`);
      startDate = startOfMonth(parsedMonth);
      endDate = endOfMonth(parsedMonth);
    } else {
      // Default ke hari ini
      const today = new Date();
      startDate = startOfDay(today);
      endDate = endOfDay(today);
    }

    // 🔹 Ambil daftar reservasi dalam rentang waktu yang dipilih
    const reservations = await prisma.reservation.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        guest: true,
        room: {
          include: { roomType: true }, // 🔹 Tambahkan ini untuk mendapatkan tipe kamar
        },
        payment: true, // 🔹 Pastikan payment memang array jika bisa ada lebih dari satu
      },
    });

    // 🔹 Format data yang dikirim ke frontend
    const reportList = reservations.map((res) => ({
      reservationId: res.id,
      guestName: res.guest.name,
      roomType: res.room.roomType?.type || "Unknown", // 🔹 Perbaiki akses tipe kamar
      totalAmount: res.payment.length > 0 ? res.payment[0].amount : 0, // 🔹 Ambil pembayaran pertama
      paymentStatus: res.payment.length > 0 ? res.payment[0].status : "PENDING", // 🔹 Ambil status pembayaran pertama
      reservationDate: res.createdAt,
    }));

    res.json(reportList);
  } catch (error) {
    console.error("Error fetching report list:", error);
    res.status(500).json({ message: "Gagal mendapatkan laporan", error });
  }
};

// // ✅ Hapus laporan
// export const deleteReport = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;

//     await prisma.report.delete({ where: { id } });

//     res.json({ message: "Laporan berhasil dihapus" });
//   } catch (error) {
//     console.error("Error deleting report:", error);
//     res.status(500).json({ message: "Gagal menghapus laporan", error });
//   }
// };

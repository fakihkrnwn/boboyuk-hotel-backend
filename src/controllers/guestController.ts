import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ✅ Dapatkan semua tamu
export const getGuests = async (_req: Request, res: Response) => {
  try {
    const guests = await prisma.guest.findMany({
      include: {
        reservations: {
          where: {
            status: { in: ["OPEN", "CHECKED_IN", "CHECKED_OUT"] },
          },
          include: { room: true }, // ✅ Tambahkan data kamar
        },
      },
    });

    res.json(guests);
  } catch (error) {
    console.error("Error fetching guests:", error);
    res.status(500).json({ message: "Gagal mendapatkan daftar tamu", error });
  }
};

export const getGuestHistory = async (_req: Request, res: Response) => {
  try {
    const guests = await prisma.guest.findMany({
      where: {
        reservations: {
          some: { status: { in: ["CHECKED_OUT", "CANCELLED"] } }, // Tamu yang pernah menginap
        },
      },
      include: {
        reservations: {
          where: { status: { in: ["CHECKED_OUT", "CANCELLED"] } }, // Hanya reservasi yang sudah selesai
          include: {
            room: {
              include: { roomType: true }, // Ambil informasi tipe kamar
            },
          },
          orderBy: { checkIn: "desc" },
        },
      },
    });

    res.json(guests);
  } catch (error) {
    console.error("Error fetching guest history:", error);
    res.status(500).json({ message: "Gagal mendapatkan riwayat tamu", error });
  }
};

export const findGuestByIdCard = async (req: Request, res: Response): Promise<void> => {
  const { idCardNumber } = req.params;

  try {
    const guest = await prisma.guest.findFirst({
      where: { idCardNumber },
    });

    if (!guest) {
      res.status(404).json({ message: "Guest not found" });
      return;
    }

    res.json(guest);
  } catch (error) {
    console.error("Error fetching guest:", error);
    res.status(500).json({ message: "Error fetching guest", error });
  }
};

// ✅ Dapatkan detail tamu berdasarkan ID
export const getGuestById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const guest = await prisma.guest.findFirst({
      where: { id },
      include: { reservations: true },
    });

    if (!guest) {
      res.status(404).json({ message: "Tamu tidak ditemukan" });
      return;
    }

    res.json(guest);
  } catch (error) {
    console.error("Error fetching guest:", error);
    res.status(500).json({ message: "Gagal mendapatkan data tamu", error });
  }
};

// ✅ Tambahkan tamu baru
export const createGuest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, phone, address, idCardNumber } = req.body;

    // // 🔹 Cek apakah ID Card sudah ada di database
    // let guest = await prisma.guest.findFirst({
    //   where: { idCardNumber },
    // });

    // if (guest) {
    //   res.status(409).json({ message: "Guest with this ID Card already exists" });
    //   return;
    // }

    // 🔹 Jika belum ada, buat guest baru
    const guest = await prisma.guest.create({
      data: { name, email, phone, address, idCardNumber },
    });

    res.status(201).json(guest);
  } catch (error) {
    console.error("Error creating guest:", error);
    res.status(500).json({ message: "Gagal menambahkan tamu", error });
  }
};

// ✅ Perbarui informasi tamu
export const updateGuest = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, email, phone, address, idCardNumber } = req.body;

    const updatedGuest = await prisma.guest.update({
      where: { id },
      data: { name, email, phone, address, idCardNumber },
    });

    res.json(updatedGuest);
  } catch (error) {
    console.error("Error updating guest:", error);
    res.status(500).json({ message: "Gagal memperbarui tamu", error });
  }
};

// ✅ Hapus tamu
export const deleteGuest = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.guest.delete({ where: { id } });

    res.json({ message: "Tamu berhasil dihapus" });
  } catch (error) {
    console.error("Error deleting guest:", error);
    res.status(500).json({ message: "Gagal menghapus tamu", error });
  }
};

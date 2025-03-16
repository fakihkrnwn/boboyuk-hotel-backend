import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ✅ Dapatkan semua tamu
export const getGuests = async (_req: Request, res: Response) => {
  try {
    const guests = await prisma.guest.findMany({
      include: { reservations: true }, // Menyertakan riwayat reservasi tamu
    });
    res.json(guests);
  } catch (error) {
    console.error("Error fetching guests:", error);
    res.status(500).json({ message: "Gagal mendapatkan daftar tamu", error });
  }
};

// ✅ Dapatkan detail tamu berdasarkan ID
export const getGuestById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const guest = await prisma.guest.findUnique({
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
export const createGuest = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, address, idCardNumber } = req.body;

    const newGuest = await prisma.guest.create({
      data: { name, email, phone, address, idCardNumber },
    });

    res.status(201).json(newGuest);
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

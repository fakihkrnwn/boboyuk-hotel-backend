import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ✅ Dapatkan semua jenis kamar
export const getRoomTypes = async (_req: Request, res: Response) => {
  try {
    const roomTypes = await prisma.roomType.findMany({
      include: { Room: true }, // Menyertakan daftar kamar di dalamnya
    });
    res.json(roomTypes);
  } catch (error) {
    console.error("Error fetching room types:", error);
    res.status(500).json({ message: "Gagal mendapatkan daftar jenis kamar", error });
  }
};

// ✅ Dapatkan detail jenis kamar berdasarkan ID
export const getRoomTypeById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const roomType = await prisma.roomType.findUnique({
      where: { id },
      include: { Room: true },
    });

    if (!roomType) {
      res.status(404).json({ message: "Jenis kamar tidak ditemukan" });
      return;
    }

    res.json(roomType);
  } catch (error) {
    console.error("Error fetching room type:", error);
    res.status(500).json({ message: "Gagal mendapatkan data jenis kamar", error });
  }
};

// ✅ Tambahkan jenis kamar baru
export const createRoomType = async (req: Request, res: Response) => {
  try {
    const { type, capacity, facility, price } = req.body;

    // 🔹 Ubah string fasilitas yang dipisahkan koma jadi array
    const facilityArray = facility ? facility.split(",").map((item: string) => item.trim()) : [];

    const newRoomType = await prisma.roomType.create({
      data: {
        type,
        capacity,
        facility: facilityArray, // ✅ Simpan sebagai array
        price,
      },
    });

    res.status(201).json(newRoomType);
  } catch (error) {
    console.error("Error creating room type:", error);
    res.status(500).json({ message: "Gagal menambahkan jenis kamar", error });
  }
};

// ✅ Perbarui jenis kamar
export const updateRoomType = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { type, capacity, facility, price } = req.body;

    const facilityArray = facility ? facility.split(",").map((item: string) => item.trim()) : [];

    const updatedRoomType = await prisma.roomType.update({
      where: { id },
      data: {
        type,
        capacity,
        facility: facilityArray, // ✅ Simpan sebagai array
        price,
      },
    });

    res.json(updatedRoomType);
  } catch (error) {
    console.error("Error updating room type:", error);
    res.status(500).json({ message: "Gagal memperbarui jenis kamar", error });
  }
};

// ✅ Hapus jenis kamar
export const deleteRoomType = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.roomType.delete({ where: { id } });

    res.json({ message: "Jenis kamar berhasil dihapus" });
  } catch (error) {
    console.error("Error deleting room type:", error);
    res.status(500).json({ message: "Gagal menghapus jenis kamar", error });
  }
};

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

    // 1. Cek RoomType ada?
    const roomType = await prisma.roomType.findUnique({ where: { id } });
    if (!roomType) {
      res.status(404).json({ message: "Jenis kamar tidak ditemukan" });
      return;
    }

    // 2. Cek semua Room terkait
    const rooms = await prisma.room.findMany({ where: { roomTypeId: id } });

    // 3. Cek apakah ada reservation yang terkait dengan room ini
    for (const room of rooms) {
      const reservation = await prisma.reservation.findFirst({
        where: { roomId: room.id },
      });

      if (reservation) {
        res.status(400).json({ message: `Tidak bisa menghapus, kamar ${room.roomNumber} masih memiliki reservasi aktif.` });
        return;
      }
    }

    // 4. Kalau aman, hapus semua rooms
    if (rooms.length > 0) {
      await prisma.room.deleteMany({ where: { roomTypeId: id } });
    }

    // 5. Hapus room type
    await prisma.roomType.delete({ where: { id } });

    res.json({ message: "Jenis kamar beserta semua kamar di dalamnya berhasil dihapus" });
  } catch (error) {
    console.error("Error deleting room type:", error);
    res.status(500).json({ message: "Gagal menghapus jenis kamar", error });
  }
};

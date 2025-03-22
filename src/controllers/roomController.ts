import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getRooms = async (req: Request, res: Response) => {
  try {
    const { roomTypeId } = req.query; // Ambil roomTypeId dari query

    const rooms = await prisma.room.findMany({
      where: roomTypeId ? { roomTypeId: String(roomTypeId) } : {}, // Filter jika ada roomTypeId
      include: {
        roomType: {
          select: {
            id: true,
            type: true,
            capacity: true,
            facility: true,
            price: true,
          },
        },
      },
    });

    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil daftar kamar", error });
  }
};

// Menambahkan kamar baru (Admin Only)
export const createRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomNumber, roomTypeId, status } = req.body;

    // Validasi roomTypeId tidak boleh kosong
    if (!roomTypeId || typeof roomTypeId !== "string") {
      res.status(400).json({ message: "roomTypeId diperlukan dan harus berupa string" });
      return;
    }

    // Cek apakah RoomType ada di database
    const roomType = await prisma.roomType.findUnique({
      where: { id: roomTypeId },
    });

    if (!roomType) {
      res.status(400).json({ message: "roomTypeId tidak ditemukan" });
      return;
    }

    // Buat room baru
    const newRoom = await prisma.room.create({
      data: {
        roomNumber,
        status,
        roomType: { connect: { id: roomTypeId } },
      },
      include: {
        roomType: true,
      },
    });

    res.status(201).json(newRoom);
  } catch (error) {
    console.error("Error creating room:", error);
    res.status(500).json({ message: "Gagal menambahkan kamar", error });
  }
};

// Mengupdate kamar berdasarkan id (Admin Only)
export const updateRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const id: string = req.params.id; // Pastikan id tetap string
    const { roomNumber, roomTypeId, status } = req.body;

    if (roomNumber !== undefined) {
      res.status(400).json({ message: "roomNumber tidak dapat diubah" });
      return;
    }

    const updatedRoom = await prisma.room.update({
      where: { id },
      data: {
        status,
        ...(roomTypeId && { roomType: { connect: { id: roomTypeId } } }),
      },
      include: { roomType: true },
    });

    res.json(updatedRoom);
  } catch (error) {
    console.error("Error updating room:", error);
    res.status(500).json({ message: "Gagal memperbarui kamar", error });
  }
};

// 🔹 API untuk mengubah status kamar (misalnya setelah reservasi dibuat)
export const updateRoomStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const id: string = req.params.id;
    const { status } = req.body;

    if (!["AVAILABLE", "OCCUPIED", "MAINTENANCE"].includes(status)) {
      res.status(400).json({ message: "Status kamar tidak valid" });
      return;
    }

    const updatedRoom = await prisma.room.update({
      where: { id },
      data: { status },
    });

    res.json(updatedRoom);
  } catch (error) {
    console.error("Error updating room status:", error);
    res.status(500).json({ message: "Gagal mengupdate status kamar", error });
  }
};

// Menghapus kamar berdasarkan id (Admin Only)
export const deleteRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Cek apakah ada reservasi aktif pada kamar ini
    const existingReservation = await prisma.reservation.findFirst({
      where: {
        roomId: id,
        status: { notIn: ["CHECKED_OUT", "CANCELLED"] }, // Hanya reservasi yang masih aktif
      },
    });

    if (existingReservation) {
      res.status(400).json({
        message: "Tidak bisa menghapus kamar yang sedang digunakan dalam reservasi.",
      });
      return;
    }

    await prisma.room.delete({
      where: { id },
    });

    res.json({ message: "Kamar berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Gagal menghapus kamar", error });
  }
};

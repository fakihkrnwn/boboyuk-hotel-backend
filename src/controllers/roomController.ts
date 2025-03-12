import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Mendapatkan semua kamar
export const getRooms = async (req: Request, res: Response) => {
  try {
    const rooms = await prisma.room.findMany();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil daftar kamar", error });
  }
};

// Menambahkan kamar baru (Admin Only)
export const createRoom = async (req: Request, res: Response) => {
  try {
    const { roomNumber, roomType, capacity, price, status } = req.body;

    const newRoom = await prisma.room.create({
      data: {
        roomNumber,
        roomType,
        capacity,
        price,
        status,
      },
    });

    res.status(201).json(newRoom);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Gagal menambahkan kamar", error });
  }
};

// Mengupdate kamar berdasarkan id (Admin Only)
export const updateRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params; // ID dari URL
    const { roomNumber, ...updateData } = req.body; // Ambil semua data kecuali roomNumber

    // Cek apakah roomNumber dikirim di body (jika iya, tolak request)
    if (roomNumber !== undefined) {
      res.status(400).json({ message: "roomNumber tidak dapat diubah" });
      return;
    }

    const updatedRoom = await prisma.room.update({
      where: { id },
      data: updateData,
    });

    res.json(updatedRoom);
  } catch (error) {
    console.error("Error updating room:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Menghapus kamar berdasarkan id (Admin Only)
export const deleteRoom = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.room.delete({
      where: { id },
    });

    res.json({ message: "Kamar berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Gagal menghapus kamar", error });
  }
};

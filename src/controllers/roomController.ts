import { Request, Response } from "express";
import prisma from "../prisma/client";

// GET all rooms
export const getRooms = async (req: Request, res: Response) => {
  try {
    const rooms = await prisma.room.findMany();
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch rooms" });
  }
};

// GET room by ID
export const getRoomById = async (req: Request, res: Response): Promise<void> => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid room ID format" });
    return;
  }

  try {
    const room = await prisma.room.findUnique({
      where: { id },
      include: { reservations: true }, // Pastikan model ada di Prisma
    });

    if (!room) {
      res.status(404).json({ error: "Room not found" });
      return;
    }

    res.json(room);
  } catch (error) {
    console.error("Error fetching room:", error);
    res.status(500).json({ error: "Failed to fetch room" });
  }
};

// CREATE new room
export const createRoom = async (req: Request, res: Response) => {
  const { roomNumber, type, price, status } = req.body;
  try {
    const newRoom = await prisma.room.create({
      data: { roomNumber, type, price: Number(price), status },
    });
    res.status(201).json(newRoom);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to create room" });
  }
};

// UPDATE room
export const updateRoom = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { roomNumber, type, price, status } = req.body;
  try {
    const updatedRoom = await prisma.room.update({
      where: { id: Number(id) },
      data: { roomNumber, type, price: Number(price), status },
    });
    res.json(updatedRoom);
  } catch (error) {
    res.status(500).json({ error: "Failed to update room" });
  }
};

// DELETE room
export const deleteRoom = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.room.delete({ where: { id: Number(id) } });
    res.json({ message: "Room deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete room" });
  }
};

import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Mendapatkan daftar semua tamu
export const getGuests = async (req: Request, res: Response) => {
  try {
    const guests = await prisma.guest.findMany();
    res.json(guests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching guests", error });
  }
};

// Mendapatkan detail tamu berdasarkan ID
export const getGuestById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const guest = await prisma.guest.findUnique({ where: { id } });
    if (!guest) {
      res.status(404).json({ message: "Guest not found" });
      return;
    }
    res.json(guest);
  } catch (error) {
    res.status(500).json({ message: "Error fetching guest", error });
  }
};

// Menambahkan tamu baru
export const createGuest = async (req: Request, res: Response) => {
  const { firstName, lastName, email, phone, address, idCardNumber } = req.body;
  try {
    const newGuest = await prisma.guest.create({
      data: { firstName, lastName, email, phone, address, idCardNumber },
    });
    res.status(201).json(newGuest);
  } catch (error) {
    res.status(500).json({ message: "Error creating guest", error });
  }
};

// Mengupdate informasi tamu
export const updateGuest = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { firstName, lastName, email, phone, address, idCardNumber } = req.body;
  try {
    const updatedGuest = await prisma.guest.update({
      where: { id },
      data: { firstName, lastName, email, phone, address, idCardNumber },
    });
    res.json(updatedGuest);
  } catch (error) {
    res.status(500).json({ message: "Error updating guest", error });
  }
};

// Menghapus tamu
export const deleteGuest = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.guest.delete({ where: { id } });
    res.json({ message: "Guest deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting guest", error });
  }
};

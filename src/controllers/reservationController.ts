import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Get all reservations
export const getAllReservations = async (req: Request, res: Response) => {
  try {
    const reservations = await prisma.reservation.findMany({
      include: {
        room: true, // Sertakan detail kamar
        guest: true, // Sertakan detail tamu
      },
    });

    res.json(reservations);
  } catch (error) {
    console.error("Error fetching reservations:", error);
    res.status(500).json({ message: "Gagal mengambil reservasi", error });
  }
};

// Get reservation by ID
export const getReservationById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const reservation = await prisma.reservation.findUnique({
      where: { id },
      include: {
        room: true,
        guest: true,
      },
    });

    if (!reservation) {
      res.status(404).json({ message: "Reservasi tidak ditemukan" });
      return;
    }

    res.json(reservation);
  } catch (error) {
    console.error("Error fetching reservation:", error);
    res.status(500).json({ message: "Gagal mengambil reservasi", error });
  }
};

// Create reservation
export const createReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId, guestId, checkIn, checkOut, adults, children, notes } = req.body;

    // Cek apakah kamar tersedia
    const existingReservation = await prisma.reservation.findFirst({
      where: {
        roomId,
        status: { not: "CHECKED_OUT" }, // Pastikan tidak ada reservasi aktif di kamar ini
      },
    });

    if (existingReservation) {
      res.status(400).json({ message: "Kamar sedang ditempati atau dipesan." });
      return;
    }

    // Cek apakah tamu sudah terdaftar
    const guest = await prisma.guest.findUnique({ where: { id: guestId } });
    if (!guest) {
      res.status(404).json({ message: "Tamu tidak ditemukan" });
      return;
    }

    // Buat reservasi baru
    const newReservation = await prisma.reservation.create({
      data: {
        roomId,
        guestId,
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        adults,
        children,
        notes,
        status: "PENDING",
      },
    });

    res.status(201).json(newReservation);
  } catch (error) {
    console.error("Error creating reservation:", error);
    res.status(500).json({ message: "Gagal membuat reservasi", error });
  }
};

// Update reservation
export const updateReservation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { checkIn, checkOut, status, adults, children, notes } = req.body;

    const updatedReservation = await prisma.reservation.update({
      where: { id },
      data: {
        checkIn: checkIn ? new Date(checkIn) : undefined,
        checkOut: checkOut ? new Date(checkOut) : undefined,
        status,
        adults,
        children,
        notes,
      },
    });

    res.json(updatedReservation);
  } catch (error) {
    console.error("Error updating reservation:", error);
    res.status(500).json({ message: "Gagal memperbarui reservasi", error });
  }
};

// Change reservation status
export const deleteReservation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.reservation.delete({ where: { id } });

    res.json({ message: "Reservasi berhasil dihapus" });
  } catch (error) {
    console.error("Error deleting reservation:", error);
    res.status(500).json({ message: "Gagal menghapus reservasi", error });
  }
};

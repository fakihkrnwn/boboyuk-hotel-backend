import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Get all reservations
export const getReservations = async (req: Request, res: Response) => {
  try {
    const reservations = await prisma.reservation.findMany({
      include: {
        room: true,
        guest: true,
        payment: true,
      },
    });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving reservations", error });
  }
};

// Get reservation by ID
export const getReservationById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const reservation = await prisma.reservation.findUnique({
      where: { id },
      include: { room: true, guest: true, payment: true },
    });
    if (!reservation) {
      res.status(404).json({ message: "Reservation not found" });
      return;
    }
    res.json(reservation);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving reservation", error });
  }
};

// Create reservation
export const createReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId, guestId, checkIn, checkOut, adults, children, bookingDateStart, bookingDateEnd, notes } = req.body;

    // 1️⃣ Cek apakah kamar ada dan statusnya
    const room = await prisma.room.findUnique({
      where: { id: roomId },
    });

    if (!room) {
      res.status(404).json({ message: "Kamar tidak ditemukan" });
      return;
    }

    if (room.status === "TERISI") {
      res.status(400).json({ message: "Kamar ini sudah terisi, silakan pilih kamar lain" });
      return;
    }

    // 2️⃣ Cek apakah tamu ada
    const guest = await prisma.guest.findUnique({
      where: { id: guestId },
    });

    if (!guest) {
      res.status(404).json({ message: "Tamu tidak ditemukan" });
      return;
    }

    // 3️⃣ Buat reservasi baru
    const reservation = await prisma.reservation.create({
      data: {
        roomId,
        guestId,
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        adults,
        children,
        bookingDateStart: new Date(bookingDateStart),
        bookingDateEnd: new Date(bookingDateEnd),
        notes,
      },
    });

    res.status(201).json({ message: "Reservasi berhasil dibuat", reservation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Terjadi kesalahan saat membuat reservasi" });
  }
};

// Update reservation
export const updateReservation = async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;
  try {
    const updatedReservation = await prisma.reservation.update({
      where: { id },
      data,
    });
    res.json(updatedReservation);
  } catch (error) {
    res.status(500).json({ message: "Error updating reservation", error });
  }
};

// Delete reservation
export const deleteReservation = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.reservation.delete({ where: { id } });
    res.json({ message: "Reservation deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting reservation", error });
  }
};

// Change reservation status
export const updateReservationStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updatedReservation = await prisma.reservation.update({
      where: { id },
      data: { status },
    });
    res.json(updatedReservation);
  } catch (error) {
    res.status(500).json({ message: "Error updating reservation status", error });
  }
};

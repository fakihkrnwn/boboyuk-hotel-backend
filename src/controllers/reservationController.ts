import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Create Reservation
export const createReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { guestName, guestEmail, checkIn, checkOut, roomId } = req.body;

    const newReservation = await prisma.reservation.create({
      data: {
        guestName,
        guestEmail,
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        roomId: Number(roomId),
      },
    });

    res.status(201).json(newReservation);
  } catch (error) {
    console.error("Error creating reservation:", error);
    res.status(500).json({ error: "Failed to create reservation" });
  }
};

// Get All Reservations
export const getAllReservations = async (req: Request, res: Response) => {
  try {
    const reservations = await prisma.reservation.findMany({
      include: { room: true }, // Include room data
    });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: error });
  }
};

// Get Reservation by ID
export const getReservationById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const reservation = await prisma.reservation.findUnique({
      where: { id: Number(id) },
      include: { room: true },
    });

    if (!reservation) {
      res.status(404).json({ message: "Reservation not found" });
      return;
    }

    res.json(reservation);
  } catch (error) {
    console.error("Error fetching reservation:", error);
    res.status(500).json({ error: "Failed to fetch reservation" });
  }
};

// Update Reservation
export const updateReservation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { guestName, guestEmail, checkIn, checkOut, status } = req.body;

    const updatedReservation = await prisma.reservation.update({
      where: { id: parseInt(id) },
      data: { guestName, guestEmail, checkIn, checkOut, status },
    });

    res.json(updatedReservation);
  } catch (error) {
    res.status(500).json({ error: error });
  }
};

// Delete Reservation
export const deleteReservation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.reservation.delete({ where: { id: parseInt(id) } });

    res.json({ message: "Reservation deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error });
  }
};

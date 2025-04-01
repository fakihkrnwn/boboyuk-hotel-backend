import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Get all reservations
export const getAllReservations = async (req: Request, res: Response) => {
  try {
    const reservations = await prisma.reservation.findMany({
      include: {
        room: {
          include: {
            roomType: true, // Sertakan detail tipe kamar dalam relasi room
          },
        },
        guest: true,
        payment: true,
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
        payment: true,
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
    const { roomId, guestId, checkIn, checkOut, adults, children, reservationType, notes } = req.body;

    // Cek apakah kamar tersedia
    // const existingReservation = await prisma.reservation.findFirst({
    //   where: {
    //     roomId,
    //     status: { not: "CHECKED_OUT" }, // Pastikan tidak ada reservasi aktif di kamar ini
    //   },
    // });

    // if (existingReservation) {
    //   res.status(400).json({ message: "Kamar sedang ditempati atau dipesan." });
    //   return;
    // }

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
        reservationType,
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

export const updateReservationStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    // 🔹 Update status reservasi
    const updatedReservation = await prisma.reservation.update({
      where: { id },
      data: { status },
    });

    // 🔹 Jika CHECKED_OUT, ubah status kamar menjadi NEED_CLEAN
    if (status === "CHECKED_OUT") {
      await prisma.room.update({
        where: { id: updatedReservation.roomId },
        data: { status: "NEED_CLEAN" },
      });

      // 🔹 Timer untuk mengubah status kamar ke AVAILABLE setelah 30 detik
      setTimeout(async () => {
        await prisma.room.update({
          where: { id: updatedReservation.roomId },
          data: { status: "AVAILABLE" },
        });
        console.log(`✅ Room ${updatedReservation.roomId} kembali AVAILABLE`);
      }, 30000);
    }

    res.json({ message: `Reservasi diperbarui menjadi ${status}` });
  } catch (error) {
    console.error("🚨 Error updating reservation status:", error);
    res.status(500).json({ message: "Error updating reservation status" });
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

export const getReservationPaymentDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params; // Ambil reservationId dari URL

    const reservation = await prisma.reservation.findUnique({
      where: { id },
      include: {
        room: {
          include: {
            roomType: true, // Ambil detail tipe kamar
          },
        },
        guest: true, // Ambil informasi tamu (jika sudah ada)
      },
    });

    if (!reservation) {
      res.status(404).json({ message: "Reservasi tidak ditemukan" });
      return;
    }

    res.status(200).json(reservation);
  } catch (error) {
    console.error("Error fetching reservation details:", error);
    res.status(500).json({ message: "Gagal mengambil data reservasi", error });
  }
};

export const getCheckInToday = async (_req: Request, res: Response) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const checkIns = await prisma.reservation.findMany({
      where: {
        checkIn: {
          gte: today,
          lt: tomorrow,
        },
      },
      include: { guest: true, room: true },
    });

    res.json(checkIns);
  } catch (error) {
    console.error("Error fetching check-in today:", error);
    res.status(500).json({ message: "Gagal mendapatkan data check-in hari ini" });
  }
};

export const getGuestStatsLast7Days = async (_req: Request, res: Response) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const last7Days = new Date(today);
    last7Days.setDate(today.getDate() - 6);

    const reservations = await prisma.reservation.findMany({
      where: {
        checkIn: {
          gte: last7Days,
          lte: today,
        },
      },
      select: {
        checkIn: true,
        adults: true,
        children: true,
      },
    });

    const stats: { [date: string]: number } = {};
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(today.getDate() - i);
      const dateString = date.toISOString().split("T")[0];
      stats[dateString] = 0;
    }

    reservations.forEach((res) => {
      const dateString = res.checkIn.toISOString().split("T")[0];
      stats[dateString] += res.adults + res.children;
    });

    res.json(stats);
  } catch (error) {
    console.error("Error fetching guest stats:", error);
    res.status(500).json({ message: "Gagal mendapatkan statistik tamu" });
  }
};

export const addGuestToReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params; // Reservation ID
    const { name, email, phone, address, idCardNumber } = req.body;

    // Cek apakah reservasi ada
    const reservation = await prisma.reservation.findUnique({
      where: { id },
    });

    if (!reservation) {
      res.status(404).json({ message: "Reservasi tidak ditemukan" });
      return;
    }

    // Buat guest baru
    const newGuest = await prisma.guest.create({
      data: { name, email, phone, address, idCardNumber },
    });

    // Update reservasi dengan guestId baru
    await prisma.reservation.update({
      where: { id },
      data: { guestId: newGuest.id },
    });

    res.status(201).json(newGuest);
  } catch (error) {
    console.error("Error adding guest to reservation:", error);
    res.status(500).json({ message: "Gagal menambahkan tamu", error });
  }
};

export const getInvoiceByReservationId = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const reservation = await prisma.reservation.findUnique({
      where: { id },
      include: {
        guest: true,
        room: {
          include: {
            roomType: true,
          },
        },
        payment: true,
      },
    });

    if (!reservation) {
      res.status(404).json({ message: "Reservation not found" });
      return;
    }

    res.json(reservation);
  } catch (error) {
    console.error("Error fetching invoice:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Create online reservation (user)
export const createOnlineReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roomId, guestData, checkIn, checkOut, adults, children, reservationType, notes, paymentMethod, amount } = req.body;

    // Cek apakah kamar tersedia
    const existingReservation = await prisma.reservation.findFirst({
      where: {
        roomId,
        status: { not: "CHECKED_OUT" }, // Pastikan tidak ada reservasi aktif
      },
    });

    if (existingReservation) {
      res.status(400).json({ message: "Kamar sedang ditempati atau sudah dipesan." });
      return;
    }

    // Cek apakah tamu sudah ada berdasarkan email
    let guest = await prisma.guest.findFirst({ where: { email: guestData.email } });

    if (!guest) {
      // Jika tidak ada, buat akun guest baru
      guest = await prisma.guest.create({
        data: {
          name: guestData.name,
          email: guestData.email,
          phone: guestData.phone,
          address: guestData.address,
          idCardNumber: "",
        },
      });
    }

    // Buat reservasi baru
    const newReservation = await prisma.reservation.create({
      data: {
        roomId,
        guestId: guest.id,
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        adults,
        children,
        notes,
        reservationType,
        status: "PENDING",
      },
    });

    // Buat pembayaran
    const newPayment = await prisma.payment.create({
      data: {
        reservationId: newReservation.id,
        amount: amount, // Total harga dari frontend
        paymentMethod: paymentMethod, // CASH, CREDIT_CARD, dll.
        status: "PENDING", // Belum lunas
        date: new Date(),
      },
    });

    res.status(201).json({ reservation: newReservation, payment: newPayment });
  } catch (error) {
    console.error("Error creating online reservation:", error);
    res.status(500).json({ message: "Gagal membuat reservasi", error });
  }
};

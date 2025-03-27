import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ✅ Buat reservasi online baru
export const createOnlineReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, email, phone, checkIn, checkOut, adults, children, roomId, paymentId } = req.body;

    // Pastikan kamar yang dipilih benar-benar tersedia
    const selectedRoom = await prisma.room.findUnique({
      where: { id: roomId },
    });

    if (!selectedRoom || selectedRoom.status !== "AVAILABLE") {
      res.status(400).json({ message: "Kamar yang dipilih tidak tersedia" });
      return;
    }

    // Buat reservasi online
    const onlineReservation = await prisma.onlineReservation.create({
      data: {
        fullName,
        email,
        paymentId,
        phone,
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        adults,
        children,
        roomId,
        status: "PENDING",
      },
    });

    res.status(201).json(onlineReservation);
  } catch (error) {
    console.error("Error creating online reservation:", error);
    res.status(500).json({ message: "Gagal membuat reservasi online", error });
  }
};

export const updateReservationPayment = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  console.log("Reservation ID:", id);

  try {
    const onlineReservation = await prisma.onlineReservation.findUnique({
      where: { id: id },
      include: { payment: true }, // Pastikan data pembayaran ikut di-fetch
    });

    if (!onlineReservation) {
      res.status(404).json({ message: "Reservasi tidak ditemukan" });
      return;
    }

    if (!onlineReservation.payment) {
      res.status(400).json({ message: "Pembayaran belum ada" });
      return;
    }

    // Update status pembayaran menjadi COMPLETED
    await prisma.payment.update({
      where: { id: onlineReservation.payment.id },
      data: { status: "COMPLETED" },
    });

    // Update status reservasi menjadi OPEN
    await prisma.onlineReservation.update({
      where: { id: id },
      data: { status: "OPEN" },
    });

    res.json({ message: "Pembayaran dikonfirmasi, reservasi dibuka" });
    return;
  } catch (error) {
    console.error("Error confirming online payment:", error);
    res.status(500).json({ message: "Terjadi kesalahan pada server" });
    return;
  }
};

// ✅ Proses pembayaran reservasi online
// export const payOnlineReservation = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;
//     const { amount, paymentMethod, notes } = req.body;

//     // Cek apakah reservasi online ada
//     const onlineReservation = await prisma.onlineReservation.findUnique({
//       where: { id },
//     });

//     if (!onlineReservation) {
//       res.status(404).json({ message: "Reservasi online tidak ditemukan" });
//       return;
//     }

//     // Buat pembayaran
//     const payment = await prisma.payment.create({
//       data: {
//         amount,
//         paymentMethod: paymentMethod || "OTHER",
//         notes: notes || "",
//         date: new Date(),
//         status: "PENDING",
//         reservation: { connect: { id } },
//       },
//     });

//     // Update reservasi online dengan ID pembayaran
//     await prisma.onlineReservation.update({
//       where: { id },
//       data: { paymentId: payment.id, status: "PAID" },
//     });

//     res.status(201).json({ message: "Pembayaran berhasil", payment });
//   } catch (error) {
//     console.error("Error processing payment:", error);
//     res.status(500).json({ message: "Gagal memproses pembayaran", error });
//   }
// };

// ✅ Ambil semua reservasi online
export const getOnlineReservations = async (_req: Request, res: Response) => {
  try {
    const reservations = await prisma.onlineReservation.findMany({
      include: { room: true }, // ✅ Ubah dari roomType ke room
    });
    res.json(reservations);
  } catch (error) {
    console.error("Error fetching online reservations:", error);
    res.status(500).json({ message: "Gagal mendapatkan reservasi online", error });
  }
};

// ✅ Ambil detail reservasi online berdasarkan ID
export const getOnlineReservationById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const reservation = await prisma.onlineReservation.findUnique({
      where: { id },
      include: { room: true }, // ✅ Sesuaikan dengan room
    });

    if (!reservation) {
      res.status(404).json({ message: "Reservasi online tidak ditemukan" });
      return;
    }

    res.json(reservation);
  } catch (error) {
    console.error("Error fetching online reservation:", error);
    res.status(500).json({ message: "Gagal mendapatkan detail reservasi", error });
  }
};

// ✅ Admin mengonfirmasi reservasi online menjadi reservasi utama
// export const confirmOnlineReservation = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { id } = req.params;

//     // Ambil reservasi online
//     const onlineReservation = await prisma.onlineReservation.findUnique({
//       where: { id },
//     });

//     if (!onlineReservation) {
//       res.status(404).json({ message: "Reservasi online tidak ditemukan" });
//       return;
//     }

//     if (onlineReservation.status !== "PAID") {
//       res.status(400).json({ message: "Reservasi belum dibayar" });
//       return;
//     }

//     // Ambil kamar yang sudah dipilih saat booking
//     const selectedRoom = await prisma.room.findUnique({
//       where: { id: onlineReservation.roomId },
//     });

//     if (!selectedRoom || selectedRoom.status !== "AVAILABLE") {
//       res.status(400).json({ message: "Kamar yang dipilih tidak tersedia atau sudah ditempati" });
//       return;
//     }

//     // Buat Guest
//     const guest = await prisma.guest.create({
//       data: {
//         name: onlineReservation.fullName,
//         email: onlineReservation.email,
//         phone: onlineReservation.phone,
//         address: "",
//         idCardNumber: "",
//       },
//     });

//     // Buat reservasi utama
//     const reservation = await prisma.reservation.create({
//       data: {
//         roomId: onlineReservation.roomId,
//         guestId: guest.id,
//         checkIn: onlineReservation.checkIn,
//         checkOut: onlineReservation.checkOut,
//         adults: onlineReservation.adults,
//         children: onlineReservation.children,
//         status: "PENDING",
//       },
//     });

//     // Update status kamar menjadi "OCCUPIED"
//     await prisma.room.update({
//       where: { id: onlineReservation.roomId },
//       data: { status: "OCCUPIED" },
//     });

//     // Hapus reservasi online setelah dikonfirmasi
//     await prisma.onlineReservation.delete({ where: { id } });

//     res.status(201).json({ message: "Reservasi berhasil dikonfirmasi", reservation });
//   } catch (error) {
//     console.error("Error confirming online reservation:", error);
//     res.status(500).json({ message: "Gagal mengonfirmasi reservasi", error });
//   }
// };

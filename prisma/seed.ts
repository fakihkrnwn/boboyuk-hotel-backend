import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 🔹 Seed RoomType
  const deluxeType = await prisma.roomType.create({
    data: {
      type: "Deluxe",
      capacity: 2,
      facility: ["AC", "WiFi", "TV"], // JSON format
      price: 500000,
    },
  });

  const suiteType = await prisma.roomType.create({
    data: {
      type: "Suite",
      capacity: 4,
      facility: ["AC", "WiFi", "TV", "Bathtub"],
      price: 1000000,
    },
  });

  // 🔹 Seed Room
  await prisma.room.createMany({
    data: [
      { roomNumber: 101, status: "AVAILABLE", roomTypeId: deluxeType.id },
      { roomNumber: 102, status: "AVAILABLE", roomTypeId: suiteType.id },
      { roomNumber: 103, status: "NEED_CLEAN", roomTypeId: deluxeType.id },
    ],
    skipDuplicates: true,
  });

  // 🔹 Seed User (Admin & Resepsionis)
  await prisma.user.createMany({
    data: [
      { username: "admin", name: "Admin Hotel", password: "hashedpassword", role: "ADMIN" },
      { username: "resepsionis", name: "Resepsionis", password: "hashedpassword", role: "USER" },
    ],
    skipDuplicates: true,
  });

  // 🔹 Seed Guest
  const guest1 = await prisma.guest.create({
    data: {
      name: "Budi Santoso",
      email: "budi@email.com",
      phone: "081234567890",
      address: "Jl. Merdeka No.10, Jakarta",
      idCardNumber: "1234567890123456",
    },
  });

  const guest2 = await prisma.guest.create({
    data: {
      name: "Siti Aminah",
      email: "siti@email.com",
      phone: "082345678901",
      address: "Jl. Diponegoro No.20, Bandung",
      idCardNumber: "6543210987654321",
    },
  });

  // 🔹 Seed Reservation
  const reservation1 = await prisma.reservation.create({
    data: {
      roomId: (await prisma.room.findFirst({ where: { roomNumber: 101 } }))!.id,
      guestId: guest1.id,
      checkIn: new Date("2025-03-15"),
      checkOut: new Date("2025-03-18"),
      status: "PENDING",
      adults: 2,
      children: 0,
      notes: "Permintaan extra bed",
    },
  });

  const reservation2 = await prisma.reservation.create({
    data: {
      roomId: (await prisma.room.findFirst({ where: { roomNumber: 102 } }))!.id,
      guestId: guest2.id,
      checkIn: new Date("2025-04-01"),
      checkOut: new Date("2025-04-05"),
      status: "PENDING",
      adults: 2,
      children: 1,
      notes: "Permintaan kamar dekat lift",
    },
  });

  // 🔹 Seed Payment
  await prisma.payment.createMany({
    data: [
      { reservationId: reservation1.id, amount: 500000, paymentMethod: "CREDIT_CARD", date: new Date(), status: "COMPLETED" },
      { reservationId: reservation2.id, amount: 1000000, paymentMethod: "TRANSFER", date: new Date(), status: "PENDING" },
    ],
    skipDuplicates: true,
  });

  // 🔹 Seed Report
  await prisma.report.createMany({
    data: [
      { reservationId: reservation1.id, income: 500000, dailyReportDate: new Date() },
      { reservationId: reservation2.id, income: 1000000, dailyReportDate: new Date() },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

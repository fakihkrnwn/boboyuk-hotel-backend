import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // 🔹 Hash password default untuk admin
  const hashedPassword = await bcrypt.hash("admin", 10);

  // 🔹 Seeding User (Admin & User)
  const admin = await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      name: "Administrator",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  const user = await prisma.user.upsert({
    where: { username: "user" },
    update: {},
    create: {
      username: "user",
      name: "Guest User",
      password: await bcrypt.hash("user123", 10),
      role: "USER",
    },
  });

  // 🔹 Seeding Room Types
  const deluxeRoomType = await prisma.roomType.create({
    data: {
      type: "Deluxe Room",
      capacity: 2,
      facility: ["WiFi", "TV", "Mini Bar"],
      price: 1000000,
    },
  });

  const suiteRoomType = await prisma.roomType.create({
    data: {
      type: "Suite Room",
      capacity: 4,
      facility: ["WiFi", "TV", "Mini Bar", "Private Pool"],
      price: 2500000,
    },
  });

  // 🔹 Seeding Rooms
  const rooms = await prisma.room.createMany({
    data: [
      { roomNumber: 101, status: "AVAILABLE", roomTypeId: deluxeRoomType.id },
      { roomNumber: 102, status: "AVAILABLE", roomTypeId: deluxeRoomType.id },
      { roomNumber: 201, status: "NEED_CLEAN", roomTypeId: suiteRoomType.id },
    ],
  });

  // 🔹 Seeding Guests
  const guest = await prisma.guest.create({
    data: {
      name: "John Doe",
      email: "johndoe@example.com",
      phone: "08123456789",
      address: "Jl. Contoh No. 123, Jakarta",
      idCardNumber: "1234567890",
    },
  });

  // 🔹 Seeding Reservation
  const reservation = await prisma.reservation.create({
    data: {
      roomId: (await prisma.room.findFirst({ where: { roomNumber: 101 } }))!.id,
      guestId: guest.id,
      checkIn: new Date("2025-04-01"),
      checkOut: new Date("2025-04-05"),
      status: "PENDING",
      adults: 2,
      children: 0,
      notes: "Harap siapkan kamar sebelum kedatangan.",
      reservationType: "ONLINE",
    },
  });

  // 🔹 Seeding Payment
  await prisma.payment.create({
    data: {
      reservationId: reservation.id,
      amount: 1000000 * 4, // 4 malam
      paymentMethod: "TRANSFER",
      date: new Date(),
      status: "PENDING",
    },
  });

  console.log("✅ Seeding selesai!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

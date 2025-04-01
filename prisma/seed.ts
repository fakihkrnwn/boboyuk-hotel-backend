import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // 🔹 Hash password default untuk admin
  const hashedPassword = await bcrypt.hash("admin", 10);

  // 🔹 Seeding User (Admin, User & Staff)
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

  const superiorRoomType = await prisma.roomType.create({
    data: {
      type: "Superior Room",
      capacity: 2,
      facility: ["WiFi", "TV", "Mini Bar", "Balcony"],
      price: 1500000,
    },
  });

  // 🔹 Seeding Rooms
  const rooms = await prisma.room.createMany({
    data: [
      { roomNumber: 101, status: "OCCUPIED", roomTypeId: deluxeRoomType.id },
      { roomNumber: 102, status: "AVAILABLE", roomTypeId: deluxeRoomType.id },
      { roomNumber: 201, status: "AVAILABLE", roomTypeId: suiteRoomType.id },
      { roomNumber: 202, status: "OCCUPIED", roomTypeId: suiteRoomType.id },
      { roomNumber: 301, status: "AVAILABLE", roomTypeId: superiorRoomType.id },
      { roomNumber: 302, status: "AVAILABLE", roomTypeId: superiorRoomType.id },
    ],
  });

  // 🔹 Seeding Guests
  const guest1 = await prisma.guest.create({
    data: {
      name: "John Doe",
      email: "johndoe@example.com",
      phone: "08123456789",
      address: "Jl. Contoh No. 123, Jakarta",
      idCardNumber: "1234567890",
    },
  });

  const guest2 = await prisma.guest.create({
    data: {
      name: "Jane Doe",
      email: "janedoe@example.com",
      phone: "08129876543",
      address: "Jl. Mawar No. 45, Bandung",
      idCardNumber: "",
    },
  });

  // 🔹 Seeding Reservations
  const reservation1 = await prisma.reservation.create({
    data: {
      roomId: (await prisma.room.findFirst({ where: { roomNumber: 101 } }))!.id,
      guestId: guest1.id,
      checkIn: new Date("2025-04-01"),
      checkOut: new Date("2025-04-05"),
      status: "PENDING",
      adults: 2,
      children: 0,
      notes: "Smoking room",
      reservationType: "WALK_IN",
    },
  });

  const reservation2 = await prisma.reservation.create({
    data: {
      roomId: (await prisma.room.findFirst({ where: { roomNumber: 202 } }))!.id,
      guestId: guest2.id,
      checkIn: new Date("2025-04-10"),
      checkOut: new Date("2025-04-15"),
      status: "PENDING",
      adults: 2,
      children: 1,
      notes: "Request extra bed untuk anak.",
      reservationType: "ONLINE",
    },
  });

  // 🔹 Seeding Payments
  await prisma.payment.create({
    data: {
      reservationId: reservation1.id,
      amount: 1000000 * 4, // 4 malam
      paymentMethod: "TRANSFER",
      date: new Date(),
      status: "PENDING",
    },
  });

  await prisma.payment.create({
    data: {
      reservationId: reservation2.id,
      amount: 1500000 * 5, // 5 malam
      paymentMethod: "CREDIT_CARD",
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

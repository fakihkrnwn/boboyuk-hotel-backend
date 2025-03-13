/*
  Warnings:

  - You are about to drop the column `guestEmail` on the `reservation` table. All the data in the column will be lost.
  - You are about to drop the column `guestName` on the `reservation` table. All the data in the column will be lost.
  - You are about to drop the column `roomId` on the `reservation` table. All the data in the column will be lost.
  - You are about to alter the column `status` on the `reservation` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(3))`.
  - The primary key for the `room` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `room` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `room` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `room` table. All the data in the column will be lost.
  - You are about to alter the column `roomNumber` on the `room` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.
  - You are about to alter the column `status` on the `room` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(1))`.
  - The primary key for the `user` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `user` table. All the data in the column will be lost.
  - You are about to alter the column `role` on the `user` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(0))`.
  - You are about to drop the `roomservice` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `transaction` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `adults` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bookingDateEnd` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bookingDateStart` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `children` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `guestId` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `roomNumber` to the `Reservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `capacity` to the `Room` table without a default value. This is not possible if the table is not empty.
  - Added the required column `roomType` to the `Room` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `username` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `reservation` DROP FOREIGN KEY `Reservation_roomId_fkey`;

-- DropForeignKey
ALTER TABLE `roomservice` DROP FOREIGN KEY `RoomService_reservationId_fkey`;

-- DropForeignKey
ALTER TABLE `transaction` DROP FOREIGN KEY `Transaction_reservationId_fkey`;

-- DropIndex
DROP INDEX `Reservation_roomId_fkey` ON `reservation`;

-- DropIndex
DROP INDEX `Room_roomNumber_key` ON `room`;

-- AlterTable
ALTER TABLE `reservation` DROP COLUMN `guestEmail`,
    DROP COLUMN `guestName`,
    DROP COLUMN `roomId`,
    ADD COLUMN `adults` INTEGER NOT NULL,
    ADD COLUMN `bookingDateEnd` DATETIME(3) NOT NULL,
    ADD COLUMN `bookingDateStart` DATETIME(3) NOT NULL,
    ADD COLUMN `children` INTEGER NOT NULL,
    ADD COLUMN `guestId` INTEGER NOT NULL,
    ADD COLUMN `notes` VARCHAR(191) NULL,
    ADD COLUMN `roomNumber` INTEGER NOT NULL,
    MODIFY `status` ENUM('PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED') NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE `room` DROP PRIMARY KEY,
    DROP COLUMN `createdAt`,
    DROP COLUMN `id`,
    DROP COLUMN `type`,
    ADD COLUMN `capacity` INTEGER NOT NULL,
    ADD COLUMN `roomType` VARCHAR(191) NOT NULL,
    MODIFY `roomNumber` INTEGER NOT NULL AUTO_INCREMENT,
    MODIFY `status` ENUM('TERISI', 'TERSEDIA') NOT NULL DEFAULT 'TERSEDIA',
    ADD PRIMARY KEY (`roomNumber`);

-- AlterTable
ALTER TABLE `user` DROP PRIMARY KEY,
    DROP COLUMN `createdAt`,
    DROP COLUMN `id`,
    ADD COLUMN `phone` VARCHAR(191) NOT NULL,
    ADD COLUMN `username` VARCHAR(191) NOT NULL,
    MODIFY `role` ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    ADD PRIMARY KEY (`username`);

-- DropTable
DROP TABLE `roomservice`;

-- DropTable
DROP TABLE `transaction`;

-- CreateTable
CREATE TABLE `CleaningSchedule` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `roomNumber` INTEGER NOT NULL,
    `scheduledDate` DATETIME(3) NOT NULL,
    `status` ENUM('COMPLETED', 'SCHEDULED') NOT NULL DEFAULT 'SCHEDULED',
    `assignedStaff` VARCHAR(191) NOT NULL,
    `notes` VARCHAR(191) NULL,

    UNIQUE INDEX `CleaningSchedule_roomNumber_key`(`roomNumber`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Payment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `reservationId` INTEGER NOT NULL,
    `amount` DOUBLE NOT NULL,
    `paymentMethod` ENUM('CASH', 'CREDIT_CARD', 'DEBIT_CARD', 'TRANSFER', 'OTHER') NOT NULL,
    `paymentDate` DATETIME(3) NOT NULL,
    `paymentNotes` VARCHAR(191) NULL,
    `status` ENUM('PENDING', 'PAID') NOT NULL DEFAULT 'PENDING',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Guest` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `firstName` VARCHAR(191) NOT NULL,
    `lastName` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `idCardNumber` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Report` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `reservationId` INTEGER NOT NULL,
    `income` DOUBLE NOT NULL,
    `dailyReportDate` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Report_reservationId_key`(`reservationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `CleaningSchedule` ADD CONSTRAINT `CleaningSchedule_roomNumber_fkey` FOREIGN KEY (`roomNumber`) REFERENCES `Room`(`roomNumber`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Reservation` ADD CONSTRAINT `Reservation_roomNumber_fkey` FOREIGN KEY (`roomNumber`) REFERENCES `Room`(`roomNumber`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Reservation` ADD CONSTRAINT `Reservation_guestId_fkey` FOREIGN KEY (`guestId`) REFERENCES `Guest`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Payment` ADD CONSTRAINT `Payment_reservationId_fkey` FOREIGN KEY (`reservationId`) REFERENCES `Reservation`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Report` ADD CONSTRAINT `Report_reservationId_fkey` FOREIGN KEY (`reservationId`) REFERENCES `Reservation`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

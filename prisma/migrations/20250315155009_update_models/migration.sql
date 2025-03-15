/*
  Warnings:

  - You are about to drop the column `firstName` on the `guest` table. All the data in the column will be lost.
  - You are about to drop the column `lastName` on the `guest` table. All the data in the column will be lost.
  - You are about to drop the column `paymentDate` on the `payment` table. All the data in the column will be lost.
  - You are about to drop the column `paymentNotes` on the `payment` table. All the data in the column will be lost.
  - The values [PAID] on the enum `Payment_status` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `bookingDateEnd` on the `reservation` table. All the data in the column will be lost.
  - You are about to drop the column `bookingDateStart` on the `reservation` table. All the data in the column will be lost.
  - The values [CONFIRMED] on the enum `Reservation_status` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `capacity` on the `room` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `room` table. All the data in the column will be lost.
  - You are about to drop the column `roomType` on the `room` table. All the data in the column will be lost.
  - You are about to alter the column `status` on the `room` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(0))` to `Enum(EnumId(1))`.
  - You are about to drop the column `email` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `user` table. All the data in the column will be lost.
  - You are about to drop the `cleaningschedule` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `name` to the `Guest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `date` to the `Payment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `roomTypeId` to the `Room` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `cleaningschedule` DROP FOREIGN KEY `CleaningSchedule_roomId_fkey`;

-- DropIndex
DROP INDEX `User_email_key` ON `user`;

-- AlterTable
ALTER TABLE `guest` DROP COLUMN `firstName`,
    DROP COLUMN `lastName`,
    ADD COLUMN `name` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `payment` DROP COLUMN `paymentDate`,
    DROP COLUMN `paymentNotes`,
    ADD COLUMN `date` DATETIME(3) NOT NULL,
    ADD COLUMN `notes` VARCHAR(191) NULL,
    MODIFY `status` ENUM('PENDING', 'COMPLETED', 'FAILED') NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE `reservation` DROP COLUMN `bookingDateEnd`,
    DROP COLUMN `bookingDateStart`,
    MODIFY `status` ENUM('PENDING', 'OPEN', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED') NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE `room` DROP COLUMN `capacity`,
    DROP COLUMN `price`,
    DROP COLUMN `roomType`,
    ADD COLUMN `roomTypeId` VARCHAR(191) NOT NULL,
    MODIFY `status` ENUM('OCCUPIED', 'NEED_CLEAN', 'AVAILABLE') NOT NULL DEFAULT 'AVAILABLE';

-- AlterTable
ALTER TABLE `user` DROP COLUMN `email`,
    DROP COLUMN `phone`;

-- DropTable
DROP TABLE `cleaningschedule`;

-- CreateTable
CREATE TABLE `RoomType` (
    `id` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `capacity` INTEGER NOT NULL,
    `facility` JSON NOT NULL,
    `price` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Room` ADD CONSTRAINT `Room_roomTypeId_fkey` FOREIGN KEY (`roomTypeId`) REFERENCES `RoomType`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

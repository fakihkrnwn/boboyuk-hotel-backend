/*
  Warnings:

  - You are about to drop the `onlinereservation` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `onlinereservation` DROP FOREIGN KEY `OnlineReservation_paymentId_fkey`;

-- DropForeignKey
ALTER TABLE `onlinereservation` DROP FOREIGN KEY `OnlineReservation_roomId_fkey`;

-- AlterTable
ALTER TABLE `reservation` ADD COLUMN `reservationType` ENUM('WALK_IN', 'ONLINE') NOT NULL DEFAULT 'WALK_IN';

-- DropTable
DROP TABLE `onlinereservation`;

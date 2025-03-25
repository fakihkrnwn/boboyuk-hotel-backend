/*
  Warnings:

  - You are about to drop the column `roomTypeId` on the `onlinereservation` table. All the data in the column will be lost.
  - Added the required column `roomId` to the `OnlineReservation` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `onlinereservation` DROP FOREIGN KEY `OnlineReservation_roomTypeId_fkey`;

-- DropIndex
DROP INDEX `OnlineReservation_roomTypeId_fkey` ON `onlinereservation`;

-- AlterTable
ALTER TABLE `onlinereservation` DROP COLUMN `roomTypeId`,
    ADD COLUMN `roomId` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `OnlineReservation` ADD CONSTRAINT `OnlineReservation_roomId_fkey` FOREIGN KEY (`roomId`) REFERENCES `Room`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

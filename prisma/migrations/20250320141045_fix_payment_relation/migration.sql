/*
  Warnings:

  - A unique constraint covering the columns `[reservationId]` on the table `Payment` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `payment` DROP FOREIGN KEY `Payment_reservationId_fkey`;

-- DropIndex
DROP INDEX `Payment_reservationId_fkey` ON `payment`;

-- CreateIndex
CREATE UNIQUE INDEX `Payment_reservationId_key` ON `Payment`(`reservationId`);

-- AddForeignKey
ALTER TABLE `Payment` ADD CONSTRAINT `Payment_reservationId_fkey` FOREIGN KEY (`reservationId`) REFERENCES `Reservation`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

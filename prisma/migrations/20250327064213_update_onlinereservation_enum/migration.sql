/*
  Warnings:

  - The values [PAID] on the enum `OnlineReservation_status` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `onlinereservation` MODIFY `status` ENUM('PENDING', 'OPEN', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED') NOT NULL DEFAULT 'PENDING';

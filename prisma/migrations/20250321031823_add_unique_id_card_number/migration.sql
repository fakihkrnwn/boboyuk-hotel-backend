/*
  Warnings:

  - A unique constraint covering the columns `[idCardNumber]` on the table `Guest` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Guest_idCardNumber_key` ON `Guest`(`idCardNumber`);

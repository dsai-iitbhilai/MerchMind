/*
  Warnings:

  - You are about to drop the column `data` on the `Project` table. All the data in the column will be lost.
  - Added the required column `canvasData` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `club` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `domain` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `merchType` to the `Project` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Project" DROP COLUMN "data",
ADD COLUMN     "canvasData" JSONB NOT NULL,
ADD COLUMN     "club" TEXT NOT NULL,
ADD COLUMN     "domain" TEXT NOT NULL,
ADD COLUMN     "merchType" TEXT NOT NULL;

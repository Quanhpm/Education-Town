/*
  Warnings:

  - Added the required column `parentPhone` to the `Student` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Student_email_key";

-- AlterTable
ALTER TABLE "Student" ADD COLUMN     "parentName" TEXT,
ADD COLUMN     "parentPhone" TEXT NOT NULL,
ALTER COLUMN "email" DROP NOT NULL;

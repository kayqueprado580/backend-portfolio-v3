/*
  Warnings:

  - You are about to drop the column `userId` on the `summaries` table. All the data in the column will be lost.
  - You are about to drop the column `code_access` on the `users` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "summaries" DROP CONSTRAINT "summaries_userId_fkey";

-- DropIndex
DROP INDEX "summaries_userId_key";

-- AlterTable
ALTER TABLE "summaries" DROP COLUMN "userId";

-- AlterTable
ALTER TABLE "users" DROP COLUMN "code_access";

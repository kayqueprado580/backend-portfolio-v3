/*
  Warnings:

  - A unique constraint covering the columns `[title]` on the table `presentations` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[title]` on the table `summaries` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "presentations" ALTER COLUMN "body" DROP NOT NULL;

-- AlterTable
ALTER TABLE "summaries" ALTER COLUMN "body" DROP NOT NULL;

-- CreateTable
CREATE TABLE "knowledges" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "type" TEXT,
    "description" TEXT,
    "icon" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "knowledges_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contacts" (
    "id" SERIAL NOT NULL,
    "linkedin" TEXT NOT NULL,
    "linkedin_url" TEXT NOT NULL,
    "github" TEXT NOT NULL,
    "github_url" TEXT NOT NULL,
    "locate" TEXT,
    "phone" TEXT,
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "contacts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "description" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "image" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "knowledges_title_key" ON "knowledges"("title");

-- CreateIndex
CREATE UNIQUE INDEX "contacts_linkedin_key" ON "contacts"("linkedin");

-- CreateIndex
CREATE UNIQUE INDEX "contacts_github_key" ON "contacts"("github");

-- CreateIndex
CREATE UNIQUE INDEX "contacts_locate_key" ON "contacts"("locate");

-- CreateIndex
CREATE UNIQUE INDEX "contacts_email_key" ON "contacts"("email");

-- CreateIndex
CREATE UNIQUE INDEX "projects_title_key" ON "projects"("title");

-- CreateIndex
CREATE UNIQUE INDEX "presentations_title_key" ON "presentations"("title");

-- CreateIndex
CREATE UNIQUE INDEX "summaries_title_key" ON "summaries"("title");

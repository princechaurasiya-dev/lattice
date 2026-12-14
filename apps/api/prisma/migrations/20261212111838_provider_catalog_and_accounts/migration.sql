/*
  Warnings:

  - You are about to drop the column `encryptedApiKey` on the `ProviderConnection` table. All the data in the column will be lost.
  - You are about to drop the column `provider` on the `ProviderConnection` table. All the data in the column will be lost.
  - You are about to drop the column `providerConnectionId` on the `ProviderModel` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId,commonProviderId]` on the table `ProviderConnection` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[providerAccountId,externalId]` on the table `ProviderModel` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `commonProviderId` to the `ProviderConnection` table without a default value. This is not possible if the table is not empty.
  - Added the required column `providerAccountId` to the `ProviderModel` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ProviderModel" DROP CONSTRAINT "ProviderModel_providerConnectionId_fkey";

-- DropIndex
DROP INDEX "ProviderConnection_provider_idx";

-- DropIndex
DROP INDEX "ProviderModel_providerConnectionId_enabled_idx";

-- DropIndex
DROP INDEX "ProviderModel_providerConnectionId_externalId_key";

-- AlterTable
ALTER TABLE "ProviderConnection" DROP COLUMN "encryptedApiKey",
DROP COLUMN "provider",
ADD COLUMN     "commonProviderId" TEXT NOT NULL,
ADD COLUMN     "enabled" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "ProviderModel" DROP COLUMN "providerConnectionId",
ADD COLUMN     "providerAccountId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "CommonProvider" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "baseUrl" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "models" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CommonProvider_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProviderAccount" (
    "id" TEXT NOT NULL,
    "providerConnectionId" TEXT NOT NULL,
    "name" TEXT,
    "encryptedApiKey" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "status" TEXT NOT NULL DEFAULT 'untested',
    "lastValidatedAt" TIMESTAMP(3),
    "lastError" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProviderAccount_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CommonProvider_slug_key" ON "CommonProvider"("slug");

-- CreateIndex
CREATE INDEX "ProviderAccount_providerConnectionId_idx" ON "ProviderAccount"("providerConnectionId");

-- CreateIndex
CREATE INDEX "ProviderAccount_providerConnectionId_enabled_idx" ON "ProviderAccount"("providerConnectionId", "enabled");

-- CreateIndex
CREATE INDEX "ProviderConnection_commonProviderId_idx" ON "ProviderConnection"("commonProviderId");

-- CreateIndex
CREATE UNIQUE INDEX "ProviderConnection_userId_commonProviderId_key" ON "ProviderConnection"("userId", "commonProviderId");

-- CreateIndex
CREATE INDEX "ProviderModel_providerAccountId_enabled_idx" ON "ProviderModel"("providerAccountId", "enabled");

-- CreateIndex
CREATE UNIQUE INDEX "ProviderModel_providerAccountId_externalId_key" ON "ProviderModel"("providerAccountId", "externalId");

-- AddForeignKey
ALTER TABLE "ProviderConnection" ADD CONSTRAINT "ProviderConnection_commonProviderId_fkey" FOREIGN KEY ("commonProviderId") REFERENCES "CommonProvider"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProviderAccount" ADD CONSTRAINT "ProviderAccount_providerConnectionId_fkey" FOREIGN KEY ("providerConnectionId") REFERENCES "ProviderConnection"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProviderModel" ADD CONSTRAINT "ProviderModel_providerAccountId_fkey" FOREIGN KEY ("providerAccountId") REFERENCES "ProviderAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;

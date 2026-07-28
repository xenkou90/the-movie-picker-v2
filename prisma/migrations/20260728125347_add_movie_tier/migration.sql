-- CreateEnum
CREATE TYPE "Tier" AS ENUM ('MAINSTREAM', 'DEEP');

-- AlterTable
ALTER TABLE "movies" ADD COLUMN     "tier" "Tier" NOT NULL DEFAULT 'MAINSTREAM';

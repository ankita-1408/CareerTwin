-- CreateEnum
CREATE TYPE "CoachEventType" AS ENUM ('INACTIVE_USER', 'MISSED_TASK', 'LOW_COMPLETION_RATE', 'STALLED_ROADMAP', 'RESOURCE_MISMATCH', 'HIGH_PERFORMER', 'FAST_LEARNER', 'STREAK_BREAK', 'ASSESSMENT_FAILURE');

-- CreateTable
CREATE TABLE "CoachEvent" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" "CoachEventType" NOT NULL,
    "severity" TEXT NOT NULL,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CoachEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CoachInsight" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "isRead" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CoachInsight_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoadmapAdjustment" (
    "id" TEXT NOT NULL,
    "roadmapId" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "adjustmentType" TEXT NOT NULL,
    "previousState" JSONB NOT NULL,
    "newState" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RoadmapAdjustment_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "CoachEvent" ADD CONSTRAINT "CoachEvent_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CoachInsight" ADD CONSTRAINT "CoachInsight_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoadmapAdjustment" ADD CONSTRAINT "RoadmapAdjustment_roadmapId_fkey" FOREIGN KEY ("roadmapId") REFERENCES "Roadmap"("id") ON DELETE CASCADE ON UPDATE CASCADE;

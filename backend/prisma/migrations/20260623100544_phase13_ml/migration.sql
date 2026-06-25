-- CreateEnum
CREATE TYPE "DatasetType" AS ENUM ('REAL', 'SYNTHETIC', 'HYBRID');

-- CreateEnum
CREATE TYPE "ModelType" AS ENUM ('SUCCESS_PREDICTION', 'DROPOUT_RISK', 'RESOURCE_PREFERENCE');

-- CreateTable
CREATE TABLE "UserBehavior" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "learningMinutes" INTEGER NOT NULL DEFAULT 0,
    "averageSessionDuration" INTEGER NOT NULL DEFAULT 0,
    "preferredResourceType" TEXT,
    "streakBreaks" INTEGER NOT NULL DEFAULT 0,
    "assessmentFrequency" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "completionPatterns" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UserBehavior_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ModelPrediction" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "modelType" "ModelType" NOT NULL,
    "predictionValue" TEXT NOT NULL,
    "confidenceScore" DOUBLE PRECISION NOT NULL,
    "explanation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ModelPrediction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PredictionHistory" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "modelType" "ModelType" NOT NULL,
    "previousValue" TEXT NOT NULL,
    "newValue" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PredictionHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrainingDatasetMetadata" (
    "id" TEXT NOT NULL,
    "modelName" "ModelType" NOT NULL,
    "modelVersion" TEXT NOT NULL,
    "datasetType" "DatasetType" NOT NULL,
    "realRecords" INTEGER NOT NULL DEFAULT 0,
    "syntheticRecords" INTEGER NOT NULL DEFAULT 0,
    "trainingDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "accuracy" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "precision" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "recall" DOUBLE PRECISION NOT NULL DEFAULT 0,

    CONSTRAINT "TrainingDatasetMetadata_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UserBehavior_userId_key" ON "UserBehavior"("userId");

-- AddForeignKey
ALTER TABLE "UserBehavior" ADD CONSTRAINT "UserBehavior_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ModelPrediction" ADD CONSTRAINT "ModelPrediction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PredictionHistory" ADD CONSTRAINT "PredictionHistory_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

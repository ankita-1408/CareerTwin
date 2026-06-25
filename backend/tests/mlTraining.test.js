import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import mlTrainingService from '../src/services/ml/mlTrainingService.js';
import fs from 'fs';
import path from 'path';

const MODEL_DIR = path.resolve('models');

vi.mock('@prisma/client', () => {
  const mPrisma = {
    trainingDatasetMetadata: {
      create: vi.fn()
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('ML Training Service', () => {
  beforeAll(() => {
    if (!fs.existsSync(MODEL_DIR)) fs.mkdirSync(MODEL_DIR);
  });

  afterAll(() => {
    // Clean up test models
    const files = ['SUCCESS_PREDICTION.json', 'DROPOUT_RISK.json', 'RESOURCE_PREFERENCE.json'];
    files.forEach(f => {
      if (fs.existsSync(path.join(MODEL_DIR, f))) {
        fs.unlinkSync(path.join(MODEL_DIR, f));
      }
    });
  });

  it('should train and save SUCCESS_PREDICTION model', async () => {
    await mlTrainingService.trainSuccessPrediction();
    expect(fs.existsSync(path.join(MODEL_DIR, 'SUCCESS_PREDICTION.json'))).toBe(true);
  });

  it('should train and save DROPOUT_RISK model', async () => {
    await mlTrainingService.trainDropoutRisk();
    expect(fs.existsSync(path.join(MODEL_DIR, 'DROPOUT_RISK.json'))).toBe(true);
  });

  it('should train and save RESOURCE_PREFERENCE model', async () => {
    await mlTrainingService.trainResourcePreference();
    expect(fs.existsSync(path.join(MODEL_DIR, 'RESOURCE_PREFERENCE.json'))).toBe(true);
  });
});

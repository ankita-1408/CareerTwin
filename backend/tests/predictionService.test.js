import { describe, it, expect, vi } from 'vitest';
import predictionService from '../src/services/ml/predictionService.js';
import featureEngineeringService from '../src/services/ml/featureEngineeringService.js';
import modelRegistryService from '../src/services/ml/modelRegistryService.js';

vi.mock('../src/services/ml/featureEngineeringService.js', () => {
  return {
    default: {
      extractSuccessFeatures: vi.fn().mockResolvedValue([0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]),
      extractDropoutFeatures: vi.fn().mockResolvedValue([0.5, 0.5, 0.5, 0.5, 0.5]),
      extractResourcePreferenceFeatures: vi.fn().mockResolvedValue([0.5, 0.5, 0.5, 0.5])
    }
  };
});

vi.mock('../src/services/ml/modelRegistryService.js', () => {
  return {
    default: {
      loadModel: vi.fn().mockResolvedValue({
        predict: vi.fn().mockReturnValue([1])
      })
    }
  };
});

vi.mock('@prisma/client', () => {
  const mPrisma = {
    modelPrediction: {
      findFirst: vi.fn().mockResolvedValue(null),
      create: vi.fn()
    },
    predictionHistory: {
      create: vi.fn()
    }
  };
  return { PrismaClient: vi.fn(() => mPrisma) };
});

describe('Prediction Service', () => {
  it('should predict success score and log it', async () => {
    const res = await predictionService.predictSuccessScore('u1');
    expect(res.successProbability).toBe(10); // Predict returns [1], 1*10 = 10
    expect(res.confidence).toBeDefined();
    expect(res.topFactors).toBeDefined();
  });

  it('should predict dropout risk and log it', async () => {
    const res = await predictionService.predictDropoutRisk('u1');
    // Predict returns [1], 1 maps to 'MEDIUM'
    expect(res.dropoutRisk).toBe('MEDIUM');
  });

  it('should predict resource preference and log it', async () => {
    const res = await predictionService.predictResourcePreference('u1');
    // Predict returns [1], 1 maps to 'VIDEO'
    expect(res.preferredFormat).toBe('VIDEO');
  });
});

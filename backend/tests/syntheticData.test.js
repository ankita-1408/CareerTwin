import { describe, it, expect } from 'vitest';
import syntheticDataService from '../src/services/ml/syntheticDataService.js';

describe('Synthetic Data Generation', () => {
  it('should generate properly structured success dataset', () => {
    const { X, y } = syntheticDataService.generateSuccessDataset(10);
    expect(X.length).toBe(10);
    expect(y.length).toBe(10);
    expect(X[0].length).toBe(8); // 8 features
  });

  it('should generate properly structured dropout dataset', () => {
    const { X, y } = syntheticDataService.generateDropoutDataset(10);
    expect(X.length).toBe(10);
    expect(y.length).toBe(10);
    expect(X[0].length).toBe(5); // 5 features
  });

  it('should generate properly structured preference dataset', () => {
    const { X, y } = syntheticDataService.generateResourcePreferenceDataset(10);
    expect(X.length).toBe(10);
    expect(y.length).toBe(10);
    expect(X[0].length).toBe(4); // 4 features
  });
});

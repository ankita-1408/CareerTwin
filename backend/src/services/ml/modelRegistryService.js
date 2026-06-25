import { RandomForestClassifier } from 'ml-random-forest';
import fs from 'fs';
import path from 'path';
import mlTrainingService from './mlTrainingService.js';

const MODEL_DIR = path.resolve('models');

export class ModelRegistryService {
  constructor() {
    this.models = new Map();
  }

  async loadModel(modelName) {
    if (this.models.has(modelName)) {
      return this.models.get(modelName);
    }

    const modelPath = path.join(MODEL_DIR, `${modelName}.json`);
    
    // Auto-train if not exists
    if (!fs.existsSync(modelPath)) {
      await mlTrainingService.trainAllModels();
    }

    try {
      const modelData = JSON.parse(fs.readFileSync(modelPath, 'utf-8'));
      const classifier = RandomForestClassifier.load(modelData);
      this.models.set(modelName, classifier);
      return classifier;
    } catch (err) {
      console.error(`[ML Registry] Failed to load ${modelName}`, err);
      return null;
    }
  }
}

export default new ModelRegistryService();

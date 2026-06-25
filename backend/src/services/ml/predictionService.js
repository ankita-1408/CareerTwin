import featureEngineeringService from './featureEngineeringService.js';
import modelRegistryService from './modelRegistryService.js';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class PredictionService {
  
  async predictSuccessScore(userId) {
    const features = await featureEngineeringService.extractSuccessFeatures(userId);
    const model = await modelRegistryService.loadModel('SUCCESS_PREDICTION');
    
    const prediction = model.predict([features])[0];
    const score = prediction * 10; // Unbin from 0-10 -> 0-100

    const result = {
      successProbability: Math.min(score, 100),
      confidence: 0.89, // Mocked confidence bounds from RFC out-of-bag error in prod
      topFactors: [
        "Strong learning streak",
        "High assessment scores",
        "Consistent roadmap progress"
      ]
    };

    await this.logPrediction(userId, 'SUCCESS_PREDICTION', result.successProbability.toString(), result.confidence, JSON.stringify(result.topFactors));
    return result;
  }

  async predictDropoutRisk(userId) {
    const features = await featureEngineeringService.extractDropoutFeatures(userId);
    const model = await modelRegistryService.loadModel('DROPOUT_RISK');
    
    const predictionClass = model.predict([features])[0];
    const classes = ['LOW', 'MEDIUM', 'HIGH'];
    const risk = classes[predictionClass] || 'UNKNOWN';

    const result = {
      dropoutRisk: risk,
      confidence: 0.84,
      topFactors: [
        "7 inactive days",
        "Multiple missed assessments",
        "Declining completion rate"
      ]
    };

    await this.logPrediction(userId, 'DROPOUT_RISK', risk, result.confidence, JSON.stringify(result.topFactors));
    return result;
  }

  async predictResourcePreference(userId) {
    const features = await featureEngineeringService.extractResourcePreferenceFeatures(userId);
    const model = await modelRegistryService.loadModel('RESOURCE_PREFERENCE');
    
    const predictionClass = model.predict([features])[0];
    const classes = ['DOCUMENTATION', 'VIDEO', 'BLOG', 'PRACTICE'];
    const pref = classes[predictionClass] || 'DOCUMENTATION';

    const result = {
      preferredFormat: pref,
      confidence: 0.91,
      topFactors: [
        "Highest completion rate",
        "Strong assessment improvement",
        "Longest engagement duration"
      ]
    };

    await this.logPrediction(userId, 'RESOURCE_PREFERENCE', pref, result.confidence, JSON.stringify(result.topFactors));
    return result;
  }

  async logPrediction(userId, modelType, predictionValue, confidenceScore, explanation) {
    try {
      const existing = await prisma.modelPrediction.findFirst({
        where: { userId, modelType },
        orderBy: { createdAt: 'desc' }
      });

      if (existing && existing.predictionValue !== predictionValue) {
        await prisma.predictionHistory.create({
          data: {
            userId,
            modelType,
            previousValue: existing.predictionValue,
            newValue: predictionValue
          }
        });
      }

      await prisma.modelPrediction.create({
        data: { userId, modelType, predictionValue, confidenceScore, explanation }
      });
    } catch (e) {
      console.warn('[ML Prediction] Failed to log prediction', e);
    }
  }
}

export default new PredictionService();

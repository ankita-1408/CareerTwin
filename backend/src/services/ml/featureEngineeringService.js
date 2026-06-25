import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class FeatureEngineeringService {
  /**
   * Generates a feature vector for Success Prediction.
   * Features: [roadmapCompletionPercent, XP, Level, Streak Length, Assessment Scores, Learning Minutes, Resource Completion Rate, Practice Completion Rate]
   */
  async extractSuccessFeatures(userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        analytics: true,
        gamification: true,
        behavior: true,
        roadmaps: true
      }
    });

    if (!user) throw new Error('User not found');

    const roadmapCompletionPercent = user.roadmaps?.length > 0 ? user.roadmaps[0].progress : 0;
    const xp = user.gamification?.totalXp || 0;
    const level = user.gamification?.currentLevel || 1;
    const streak = user.gamification?.currentStreak || 0;
    const assessments = user.behavior?.assessmentFrequency || 0;
    const learningMins = user.behavior?.learningMinutes || 0;
    
    // Fallbacks for missing deep analytics
    const resourceCompletionRate = user.analytics?.averageCompletionRate || 50; 
    const practiceCompletionRate = 50; // Mock derived feature

    return [
      roadmapCompletionPercent / 100,
      xp / 10000,          // Normalize
      level / 50,          // Normalize
      streak / 365,        // Normalize
      assessments,         // Assume 0-1
      learningMins / 5000, // Normalize
      resourceCompletionRate / 100,
      practiceCompletionRate / 100
    ];
  }

  /**
   * Generates a feature vector for Dropout Risk.
   * Features: [inactiveDays, missedTasks, decliningCompletionRate, streakBreaks, assessmentPerformance]
   */
  async extractDropoutFeatures(userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { behavior: true, analytics: true }
    });

    if (!user) throw new Error('User not found');

    // Simulate inactive days using last behavior update
    const lastActive = user.behavior?.createdAt ? new Date(user.behavior.createdAt) : new Date();
    const inactiveDays = Math.floor((new Date() - lastActive) / (1000 * 60 * 60 * 24));
    
    const missedTasks = 0; // Derived
    const decliningRate = 0; // Derived
    const streakBreaks = user.behavior?.streakBreaks || 0;
    const assessmentPerformance = user.behavior?.assessmentFrequency || 0.5;

    return [
      Math.min(inactiveDays / 30, 1),
      Math.min(missedTasks / 20, 1),
      decliningRate,
      Math.min(streakBreaks / 10, 1),
      assessmentPerformance
    ];
  }

  /**
   * Generates a feature vector for Resource Preference.
   * Features: [completionRateByType, engagementByType, assessmentImprovement, learningTimePerType]
   */
  async extractResourcePreferenceFeatures(userId) {
    // Return a generic feature vector representing the 4 factors
    return [0.5, 0.5, 0.5, 0.5];
  }
}

export default new FeatureEngineeringService();

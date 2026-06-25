import { PrismaClient } from '@prisma/client';
import recommendationService from './recommendationService.js';
import skillGapService from './skillGapService.js';
import gamificationService from './gamification/gamificationService.js';
import analyticsService from './analytics/analyticsService.js';

const prisma = new PrismaClient();

export class RoadmapGeneratorService {

  /**
   * Generates a complete roadmap for a user targeting a specific role
   */
  async generateRoadmap(userId, roleId, currentSkillIds = [], title = 'Career Roadmap') {
    // 1. Get Recommendations for Missing Skills
    const roadmapBundles = await recommendationService.recommendForRole(roleId, currentSkillIds);
    if (!roadmapBundles || roadmapBundles.length === 0) {
      throw new Error('No missing skills found. User already has all required skills.');
    }

    // roadmapBundles is sorted by priority HIGH -> MEDIUM -> LOW
    
    // 2. Calculate dynamic duration
    const numSkills = roadmapBundles.length;
    // Base 7 days per skill
    let totalDays = numSkills * 7;
    // Standardize to 30, 60, 90, 180 bins
    const durationDays = this._calculateDurationBin(totalDays);

    // 3. Create Root Roadmap Entity
    const roadmap = await prisma.roadmap.create({
      data: {
        userId,
        targetRoleId: roleId,
        title: title,
        status: 'ACTIVE',
        progress: 0.0
      }
    });

    // 4. Generate Milestones & Weekly/Daily Plans
    let sequence = 1;
    let globalDayCounter = 1;
    
    for (const bundle of roadmapBundles) {
      const milestone = await prisma.milestone.create({
        data: {
          roadmapId: roadmap.id,
          title: `Master ${bundle.skill}`,
          description: `Focus on acquiring the ${bundle.skill} skill.`,
          sequence: sequence++,
        }
      });

      // Simple heuristic: 1 week per skill
      const week = await prisma.weekPlan.create({
        data: {
          milestoneId: milestone.id,
          weekNumber: 1, // Resetting per milestone, or we can make it global
          title: `Week of ${bundle.skill}`
        }
      });

      // Generate 7 Days (6 learning, 1 assessment)
      for (let d = 1; d <= 7; d++) {
        const isAssessment = d === 7;
        const taskTitle = isAssessment ? `${bundle.skill} Assessment` : `Learn ${bundle.skill} (Part ${d})`;
        const taskDesc = isAssessment 
          ? `Complete a quiz or mini-project covering ${bundle.skill}.`
          : `Review official documentation, watch tutorials, and practice ${bundle.skill}.`;

        const task = await prisma.dayTask.create({
          data: {
            weekPlanId: week.id,
            dayNumber: globalDayCounter++,
            title: taskTitle,
            description: taskDesc,
            estimatedMinutes: isAssessment ? 120 : 60,
            xpReward: isAssessment ? 100 : 25
          }
        });

        // 5. Attach Resources (if not an assessment day)
        if (!isAssessment) {
          await this._attachResourcesToTask(task.id, bundle.resources);
        }
      }
    }

    // Return the completed roadmap with relations
    return prisma.roadmap.findUnique({
      where: { id: roadmap.id },
      include: {
        milestones: {
          include: {
            weeks: {
              include: {
                days: {
                  include: {
                    resources: { include: { resource: true } }
                  }
                }
              }
            }
          }
        }
      }
    });
  }

  _calculateDurationBin(days) {
    if (days <= 30) return 30;
    if (days <= 60) return 60;
    if (days <= 90) return 90;
    return 180;
  }

  async _attachResourcesToTask(taskId, categorizedResources) {
    const resourcesToAttach = [];
    
    // Pick top resource from each category if available
    if (categorizedResources.officialDocumentation.length > 0) {
      resourcesToAttach.push(categorizedResources.officialDocumentation[0]);
    }
    if (categorizedResources.youtubeVideos.length > 0) {
      resourcesToAttach.push(categorizedResources.youtubeVideos[0]);
    }
    if (categorizedResources.blogs.length > 0) {
      resourcesToAttach.push(categorizedResources.blogs[0]);
    }
    if (categorizedResources.practicePlatforms.length > 0) {
      resourcesToAttach.push(categorizedResources.practicePlatforms[0]);
    }
    
    // Create relations
    for (const res of resourcesToAttach) {
      await prisma.dayTaskResource.create({
        data: {
          taskId,
          resourceId: res.id
        }
      });
    }
  }

  /**
   * Completes a task and rolls up progress to Week, Milestone, and Roadmap
   */
  async completeTaskAndRollupProgress(taskId) {
    // 1. Mark task complete
    const task = await prisma.dayTask.update({
      where: { id: taskId },
      data: { completed: true },
      include: { weekPlan: { include: { milestone: { include: { roadmap: true } } } } }
    });

    const weekPlanId = task.weekPlanId;
    const milestoneId = task.weekPlan.milestoneId;
    const roadmapId = task.weekPlan.milestone.roadmapId;

    // 2. Rollup to Milestone (progress = % of days completed)
    const allDaysInMilestone = await prisma.dayTask.findMany({
      where: { weekPlan: { milestoneId } }
    });
    
    const completedDays = allDaysInMilestone.filter(d => d.completed).length;
    const milestoneProgress = (completedDays / allDaysInMilestone.length) * 100;

    await prisma.milestone.update({
      where: { id: milestoneId },
      data: { progress: milestoneProgress }
    });

    // 3. Rollup to Roadmap
    const allMilestones = await prisma.milestone.findMany({
      where: { roadmapId }
    });

    const totalProgress = allMilestones.reduce((acc, m) => acc + m.progress, 0);
    const roadmapProgress = totalProgress / allMilestones.length;

    const updatedRoadmap = await prisma.roadmap.update({
      where: { id: roadmapId },
      data: { progress: roadmapProgress }
    });

    // 4. Trigger Gamification
    const gamificationResult = await gamificationService.processTaskCompletion(updatedRoadmap.userId, task);

    // 5. Trigger Telemetry
    const isAssessment = task.title.toLowerCase().includes('assessment');
    await analyticsService.trackEvent('TASK_COMPLETED', {
      userId: updatedRoadmap.userId,
      isAssessment,
      estimatedMinutes: task.estimatedMinutes,
      roadmapId
    });

    return {
      taskCompleted: taskId,
      milestoneProgress,
      roadmapProgress,
      gamification: gamificationResult
    };
  }
}

export default new RoadmapGeneratorService();

/**
 * Evaluates streaks and calculates bonus XP based on activity
 */
export class StreakEngine {

  /**
   * Processes a task completion to update streak logic
   * @param {Object} currentGamification - Current UserGamification record
   * @param {Date} lastActivityDate - Date of the last recorded activity
   * @param {Date} completionDate - Date of current task completion (default now)
   * @returns {Object} { newCurrentStreak, newLongestStreak, streakBonusXp }
   */
  processStreak(currentGamification, lastActivityDate, completionDate = new Date()) {
    let currentStreak = currentGamification.currentStreak || 0;
    let longestStreak = currentGamification.longestStreak || 0;
    let streakBonusXp = 0;

    // Standardize to beginning of day for comparison
    const lastDate = lastActivityDate ? new Date(lastActivityDate) : null;
    if (lastDate) {
      lastDate.setHours(0,0,0,0);
    }
    const today = new Date(completionDate);
    today.setHours(0,0,0,0);

    const msInDay = 24 * 60 * 60 * 1000;
    const diffDays = lastDate ? Math.round((today - lastDate) / msInDay) : null;

    if (diffDays === null || diffDays > 1) {
      // Missed a day or first activity ever, reset to 1
      currentStreak = 1;
    } else if (diffDays === 1) {
      // Consecutive day
      currentStreak += 1;
    } else if (diffDays === 0) {
      // Activity on the same day, streak remains unchanged
      // Do not award bonus multiple times for same streak milestone
    }

    if (currentStreak > longestStreak) {
      longestStreak = currentStreak;
    }

    // Award bonus XP for crossing thresholds (only on the day it crosses)
    if (diffDays !== 0) {
      streakBonusXp = this.calculateStreakBonus(currentStreak);
    }

    return {
      newCurrentStreak: currentStreak,
      newLongestStreak: longestStreak,
      streakBonusXp
    };
  }

  /**
   * Calculates bonus XP for hitting specific streak milestones
   */
  calculateStreakBonus(streakLength) {
    switch (streakLength) {
      case 7: return 100;
      case 30: return 500;
      case 100: return 1500;
      default: return 0;
    }
  }
}

export default new StreakEngine();

/**
 * Evaluates user levels based on accumulated XP
 */
export class LevelEngine {
  
  /**
   * Level boundaries as defined by the requirement
   */
  getLevelThresholds() {
    return [
      { level: 1, minXp: 0 },
      { level: 2, minXp: 500 },
      { level: 3, minXp: 1200 },
      { level: 4, minXp: 2500 },
      { level: 5, minXp: 5000 },
      { level: 6, minXp: 10000 },
      { level: 7, minXp: 20000 },
      { level: 8, minXp: 40000 },
      { level: 9, minXp: 80000 },
      { level: 10, minXp: 150000 }
    ];
  }

  /**
   * Calculates the correct level for a given amount of total XP
   * @param {Number} totalXp 
   * @returns {Number} Calculated level
   */
  calculateLevel(totalXp) {
    const thresholds = this.getLevelThresholds();
    
    // Sort descending by minXp to find the highest qualifying level
    const sorted = [...thresholds].sort((a, b) => b.minXp - a.minXp);
    
    for (const threshold of sorted) {
      if (totalXp >= threshold.minXp) {
        return threshold.level;
      }
    }
    
    return 1;
  }
}

export default new LevelEngine();

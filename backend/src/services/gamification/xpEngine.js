/**
 * Calculates XP rewards for various completion events.
 */
export class XpEngine {
  
  /**
   * Evaluates the baseline XP to award for a specific task or completion event
   * @param {String} eventType - Type of the event (e.g. 'TASK_LEARNING', 'TASK_PRACTICE', 'TASK_ASSESSMENT', 'WEEK', 'MILESTONE', 'ROADMAP')
   * @param {Object} options - Additional contextual options
   * @returns {Number} xp to award
   */
  calculateBaseXp(eventType, options = {}) {
    const rewards = {
      'TASK_LEARNING': 25,
      'TASK_PRACTICE': 40,
      'TASK_ASSESSMENT': 100,
      'WEEK': 200,
      'MILESTONE': 500,
      'ROADMAP': 2000
    };

    return rewards[eventType] || 0;
  }

  /**
   * Dynamically evaluates DayTask XP 
   */
  evaluateTaskXp(task) {
    if (task.title.toLowerCase().includes('assessment')) return this.calculateBaseXp('TASK_ASSESSMENT');
    if (task.title.toLowerCase().includes('practice') || task.title.toLowerCase().includes('project')) return this.calculateBaseXp('TASK_PRACTICE');
    return this.calculateBaseXp('TASK_LEARNING');
  }

}

export default new XpEngine();

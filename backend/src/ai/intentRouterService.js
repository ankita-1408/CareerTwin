export class IntentRouterService {
  /**
   * Classifies user intent to determine RAG vs Memory routing.
   */
  classifyIntent(prompt) {
    const text = prompt.toLowerCase();
    
    if (text.includes('roadmap') || text.includes('plan') || text.includes('milestone')) {
      return 'ROADMAP_HELP';
    }
    if (text.includes('skill') || text.includes('gap') || text.includes('learn')) {
      return 'SKILL_GAP_QUERY';
    }
    if (text.includes('resource') || text.includes('course') || text.includes('video') || text.includes('read')) {
      return 'RESOURCE_QUERY';
    }
    if (text.includes('progress') || text.includes('score') || text.includes('analytics')) {
      return 'PROGRESS_QUERY';
    }
    if (text.includes('interview') || text.includes('prepare') || text.includes('question')) {
      return 'INTERVIEW_PREP';
    }
    if (text.includes('advice') || text.includes('career') || text.includes('goal')) {
      return 'CAREER_GUIDANCE';
    }
    if (text.includes('hello') || text.includes('hi ') || text.includes('hey')) {
      return 'GENERAL_CHAT';
    }
    
    return 'UNKNOWN';
  }

  getRoutingStrategy(intent) {
    const ragIntents = ['ROADMAP_HELP', 'SKILL_GAP_QUERY', 'RESOURCE_QUERY', 'PROGRESS_QUERY', 'CAREER_GUIDANCE'];
    const memoryIntents = ['CAREER_GUIDANCE', 'INTERVIEW_PREP', 'GENERAL_CHAT'];
    
    return {
      useRag: ragIntents.includes(intent),
      useMemory: memoryIntents.includes(intent) || intent === 'UNKNOWN'
    };
  }
}

export default new IntentRouterService();

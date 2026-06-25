export class EmotionAnalysisService {
  /**
   * Statically analyzes user prompt for emotional indicators.
   */
  analyzeEmotion(prompt) {
    const text = prompt.toLowerCase();
    
    const patterns = {
      MOTIVATED: ['ready', 'let\'s do this', 'motivated', 'pumped', 'can\'t wait'],
      CONFUSED: ['confused', 'don\'t understand', 'lost', 'help', 'stuck', 'hard', 'difficult'],
      FRUSTRATED: ['annoying', 'stupid', 'hate', 'failing', 'sucks', 'giving up', 'frustrated'],
      EXCITED: ['yay', 'awesome', 'amazing', 'love', 'perfect', 'finally', 'excited'],
      BURNT_OUT: ['tired', 'exhausted', 'too much', 'overwhelmed', 'sleepy', 'done']
    };

    let highestEmotion = 'NEUTRAL';
    let maxMatches = 0;

    for (const [emotion, keywords] of Object.entries(patterns)) {
      const matches = keywords.filter(kw => text.includes(kw)).length;
      if (matches > maxMatches) {
        maxMatches = matches;
        highestEmotion = emotion;
      }
    }

    return {
      emotion: highestEmotion,
      confidence: maxMatches > 0 ? Math.min(maxMatches * 0.3, 0.95) : 1.0
    };
  }
}

export default new EmotionAnalysisService();

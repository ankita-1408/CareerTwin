export class MemoryScoringService {
  /**
   * Scores memory relevance based on recency and confidence.
   * In a real production system, this could also apply embeddings and cosine similarity.
   */
  scoreMemories(memories, contextPrompt = '') {
    return memories.map(memory => {
      // 1. Base confidence
      let score = memory.confidenceScore || 1.0;

      // 2. Recency decay: (mild decay over days)
      const ageDays = (new Date() - new Date(memory.updatedAt)) / (1000 * 60 * 60 * 24);
      const recencyFactor = Math.max(0.5, 1 - (ageDays * 0.01)); 
      score *= recencyFactor;

      // 3. Keyword heuristic matching (simple substitute for embeddings)
      const keywords = memory.memoryValue.toLowerCase().split(' ');
      const promptLower = contextPrompt.toLowerCase();
      let matchBonus = 0;
      keywords.forEach(kw => {
        if (kw.length > 3 && promptLower.includes(kw)) {
          matchBonus += 0.1;
        }
      });

      return {
        ...memory,
        relevanceScore: Math.min(1.0, score + matchBonus)
      };
    }).sort((a, b) => b.relevanceScore - a.relevanceScore);
  }
}

export default new MemoryScoringService();

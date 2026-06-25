export class ContextAssembler {
  /**
   * Compiles retrieved objects into a single injected prompt string.
   */
  assemble(prompt, retrievalResult) {
    const { ragDocs, memories, recentInteractions, resumeContext } = retrievalResult;

    let assembled = '';

    // History Context
    if (recentInteractions.length > 0) {
      assembled += '--- RECENT CHAT HISTORY ---\n';
      recentInteractions.forEach(interaction => {
        assembled += `User: ${interaction.prompt}\nCareerTwin: ${interaction.response}\n`;
      });
      assembled += '\n';
    }

    // Memory Context
    if (memories.length > 0) {
      assembled += '--- USER MEMORY (KNOWLEDGE BASE) ---\n';
      memories.forEach(m => {
        assembled += `- ${m.memoryType}: ${m.memoryValue}\n`;
      });
      assembled += '\n';
    }

    // RAG Context
    if (ragDocs.length > 0) {
      assembled += '--- RELEVANT RESOURCES & DOCS ---\n';
      ragDocs.forEach(d => {
        assembled += `- ${d.metadata?.title || 'Resource'}: ${d.text}\n`;
      });
      assembled += '\n';
    }

    // Resume Context
    if (resumeContext) {
      assembled += '--- USER RESUME PROFILE ---\n';
      assembled += `Skills: ${JSON.stringify(resumeContext.parsedData?.skills)}\n`;
      assembled += `Missing Skills for Target Role: ${JSON.stringify(resumeContext.analysis?.missingSkills)}\n`;
      assembled += `ATS Score: ${resumeContext.analysis?.atsScore}\n`;
      assembled += '\n';
    }

    assembled += `--- CURRENT USER PROMPT ---\n${prompt}`;
    return assembled;
  }
}

export default new ContextAssembler();

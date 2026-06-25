import axios from 'axios';

export class OpenRouterProvider {
  constructor() {
    this.apiKey = process.env.OPENROUTER_API_KEY || 'mock-key';
    this.baseUrl = 'https://openrouter.ai/api/v1/chat/completions';
    this.model = 'google/gemini-1.5-flash';
  }

  async generate(prompt, systemInstruction = null) {
    try {
      const messages = [];
      if (systemInstruction) {
        messages.push({ role: 'system', content: systemInstruction });
      }
      messages.push({ role: 'user', content: prompt });

      const response = await axios.post(
        this.baseUrl,
        {
          model: this.model,
          messages: messages,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 15000 // 15s timeout
        }
      );

      return response.data.choices[0].message.content;
    } catch (err) {
      console.error('[OpenRouterProvider] Error generating content:', err.message);
      throw new Error(`OpenRouter Provider Failed: ${err.message}`);
    }
  }
}

export default OpenRouterProvider;

export class VoiceService {
  private synthesis: SpeechSynthesis | null = null;
  private preferredVoice: SpeechSynthesisVoice | null = null;
  private isVoiceEnabled: boolean = true;

  constructor() {
    if (typeof window !== 'undefined') {
      this.synthesis = window.speechSynthesis || null;
      this.initVoices();
    }
  }

  private initVoices() {
    if (!this.synthesis) return;
    const loadVoices = () => {
      if (!this.synthesis || !this.synthesis.getVoices) return;
      const voices = this.synthesis.getVoices();
      if (voices.length > 0) {
        this.selectPreferredVoice(voices);
      }
    };
    
    // Chrome loads voices asynchronously
    if (this.synthesis && this.synthesis.onvoiceschanged !== undefined) {
      this.synthesis.onvoiceschanged = loadVoices;
    }
    loadVoices();
  }

  public selectPreferredVoice(voices: SpeechSynthesisVoice[]) {
    // Attempt to find a high-quality native English voice
    const preferredNames = [
      'Microsoft Guy Online (Natural) - English (United States)',
      'Microsoft Zira',
      'Google UK English Female',
      'Google UK English Male',
      'Google US English'
    ];

    for (const name of preferredNames) {
      const match = voices.find(v => v.name.includes(name));
      if (match) {
        this.preferredVoice = match;
        return;
      }
    }

    // Fallback to any English voice
    this.preferredVoice = voices.find(v => v.lang.startsWith('en')) || voices[0] || null;
  }

  public getVoices(): SpeechSynthesisVoice[] {
    return this.synthesis && this.synthesis.getVoices ? this.synthesis.getVoices() : [];
  }

  public setVoiceEnabled(enabled: boolean) {
    this.isVoiceEnabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  public isEnabled(): boolean {
    return this.isVoiceEnabled;
  }

  public speak(text: string, onEnd?: () => void) {
    if (!this.isVoiceEnabled) {
      if (onEnd) onEnd();
      return;
    }

    this.stop(); // Stop current speech before starting new one
    
    // Quick sanitization to remove asterisks and markdown which sound bad when spoken
    const cleanText = text.replace(/[*_#`~]/g, '');

    if (typeof window === 'undefined') return;
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    if (this.preferredVoice) {
      utterance.voice = this.preferredVoice;
    }
    
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    if (this.synthesis && this.synthesis.speak) {
      this.synthesis.speak(utterance);
    }
  }

  public stop() {
    if (this.synthesis && this.synthesis.speaking) {
      this.synthesis.cancel();
    }
  }

  public pause() {
    if (this.synthesis && this.synthesis.speaking && !this.synthesis.paused) {
      this.synthesis.pause();
    }
  }

  public resume() {
    if (this.synthesis && this.synthesis.paused) {
      this.synthesis.resume();
    }
  }
}

export const voiceService = new VoiceService();

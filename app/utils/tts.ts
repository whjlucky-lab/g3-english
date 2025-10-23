/**
 * Text-to-Speech utilities using browser SpeechSynthesis API
 */

export interface TTSOptions {
  rate?: number; // 0.1 to 10
  pitch?: number; // 0 to 2
  volume?: number; // 0 to 1
  lang?: string; // Language code
  voice?: SpeechSynthesisVoice;
}

export class TTSService {
  private synth: SpeechSynthesis;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isPlaying = false;

  constructor() {
    if (typeof window === 'undefined') {
      throw new Error('TTS service can only be used in browser environment');
    }
    this.synth = window.speechSynthesis;
  }

  /**
   * Get available voices
   */
  getVoices(): SpeechSynthesisVoice[] {
    return this.synth.getVoices();
  }

  /**
   * Get English voices (prefer US English)
   */
  getEnglishVoices(): SpeechSynthesisVoice[] {
    const voices = this.getVoices();
    return voices.filter(voice => 
      voice.lang.startsWith('en') || 
      voice.lang.includes('English')
    ).sort((a, b) => {
      // Prefer US English
      if (a.lang === 'en-US') return -1;
      if (b.lang === 'en-US') return 1;
      return a.name.localeCompare(b.name);
    });
  }

  /**
   * Get Chinese voices
   */
  getChineseVoices(): SpeechSynthesisVoice[] {
    const voices = this.getVoices();
    return voices.filter(voice => 
      voice.lang.startsWith('zh') || 
      voice.lang.includes('Chinese')
    );
  }

  /**
   * Speak text with given options
   */
  speak(text: string, options: TTSOptions = {}): Promise<void> {
    return new Promise((resolve, reject) => {
      // Stop any current speech
      this.stop();

      const utterance = new SpeechSynthesisUtterance(text);
      
      // Set options
      utterance.rate = options.rate ?? 0.8;
      utterance.pitch = options.pitch ?? 1;
      utterance.volume = options.volume ?? 1;
      utterance.lang = options.lang ?? 'en-US';

      // Set voice if provided
      if (options.voice) {
        utterance.voice = options.voice;
      } else {
        // Auto-select best English voice
        const englishVoices = this.getEnglishVoices();
        if (englishVoices.length > 0) {
          utterance.voice = englishVoices[0];
        }
      }

      // Event handlers
      utterance.onstart = () => {
        this.isPlaying = true;
        this.currentUtterance = utterance;
      };

      utterance.onend = () => {
        this.isPlaying = false;
        this.currentUtterance = null;
        resolve();
      };

      utterance.onerror = (event) => {
        this.isPlaying = false;
        this.currentUtterance = null;
        reject(new Error(`TTS Error: ${event.error}`));
      };

      // Speak
      this.synth.speak(utterance);
    });
  }

  /**
   * Speak English text (optimized for English learning)
   */
  speakEnglish(text: string, options: Omit<TTSOptions, 'lang'> = {}): Promise<void> {
    return this.speak(text, {
      ...options,
      lang: 'en-US',
      rate: options.rate ?? 0.7, // Slower for learning
    });
  }

  /**
   * Speak Chinese text
   */
  speakChinese(text: string, options: Omit<TTSOptions, 'lang'> = {}): Promise<void> {
    return this.speak(text, {
      ...options,
      lang: 'zh-CN',
      rate: options.rate ?? 0.8,
    });
  }

  /**
   * Stop current speech
   */
  stop(): void {
    if (this.isPlaying) {
      this.synth.cancel();
      this.isPlaying = false;
      this.currentUtterance = null;
    }
  }

  /**
   * Check if currently playing
   */
  getIsPlaying(): boolean {
    return this.isPlaying;
  }

  /**
   * Pause current speech
   */
  pause(): void {
    if (this.isPlaying) {
      this.synth.pause();
    }
  }

  /**
   * Resume paused speech
   */
  resume(): void {
    if (this.synth.paused) {
      this.synth.resume();
    }
  }
}

// Singleton instance
let ttsInstance: TTSService | null = null;

export function getTTSService(): TTSService {
  if (!ttsInstance) {
    ttsInstance = new TTSService();
  }
  return ttsInstance;
}

// Convenience functions
export async function speakWord(word: string): Promise<void> {
  const tts = getTTSService();
  return tts.speakEnglish(word, { rate: 0.6 }); // Very slow for learning
}

export async function speakPhrase(phrase: string): Promise<void> {
  const tts = getTTSService();
  return tts.speakEnglish(phrase, { rate: 0.7 });
}

export async function speakLetter(letter: string): Promise<void> {
  const tts = getTTSService();
  return tts.speakEnglish(letter, { rate: 0.5 }); // Very slow for letter learning
}

export async function speakChinese(text: string): Promise<void> {
  const tts = getTTSService();
  return tts.speakChinese(text);
}

// Voice loading utility
export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
    } else {
      // Voices might not be loaded yet
      const onVoicesChanged = () => {
        window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged);
        resolve(window.speechSynthesis.getVoices());
      };
      window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged);
    }
  });
}

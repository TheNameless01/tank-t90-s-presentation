import type { Language } from './types';

class AudioController {
  private ctx: AudioContext | null = null;
  public sfxEnabled = true;
  public narrationEnabled = false;
  public volume = 0.6;
  private onSpeakingChange?: (speaking: boolean) => void;

  setSpeakingCallback(cb: (speaking: boolean) => void): void {
    this.onSpeakingChange = cb;
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC) {
        try {
          this.ctx = new AC();
        } catch {
          return null;
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playClick(pitch = 640): void {
    if (!this.sfxEnabled) return;
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.55, now + 0.045);

      gain.gain.setValueAtTime(0.06 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    } catch {
      // Ignore audio errors if blocked by browser autoplay policy
    }
  }

  playSelect(): void {
    this.playClick(780);
  }

  playModeToggle(): void {
    this.playClick(520);
  }

  isSpeechSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  hasVoiceForLanguage(lang: Language): boolean {
    if (!this.isSpeechSupported()) return false;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return true; // Voices may load asynchronously
    const prefix = lang === 'ar' ? 'ar' : 'en';
    return voices.some((v) => v.lang.toLowerCase().startsWith(prefix));
  }

  speak(text: string, lang: Language): boolean {
    if (!this.isSpeechSupported() || !text.trim()) {
      this.onSpeakingChange?.(false);
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.volume = Math.max(0, Math.min(1, this.volume));
      utter.rate = lang === 'ar' ? 0.96 : 1.02;

      const voices = window.speechSynthesis.getVoices();
      const targetPrefix = lang === 'ar' ? 'ar' : 'en';
      const match = voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
      if (match) {
        utter.voice = match;
        utter.lang = match.lang;
      } else {
        utter.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
      }

      utter.onstart = () => this.onSpeakingChange?.(true);
      utter.onend = () => this.onSpeakingChange?.(false);
      utter.onerror = () => this.onSpeakingChange?.(false);

      window.speechSynthesis.speak(utter);
      this.onSpeakingChange?.(true);
      return true;
    } catch {
      this.onSpeakingChange?.(false);
      return false;
    }
  }

  stopSpeaking(): void {
    if (this.isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    this.onSpeakingChange?.(false);
  }

  dispose(): void {
    this.stopSpeaking();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const audioController = new AudioController();

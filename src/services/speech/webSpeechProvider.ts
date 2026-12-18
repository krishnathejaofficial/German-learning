import type { Spoken } from '../../content/schema/index.ts';
import type { SpeakOptions, SpeechProvider, VoiceInfo } from './types.ts';
import { chunkText, pickVoice } from './voices.ts';

const LOCALE = { de: 'de-DE', en: 'en-GB' } as const;

/** Text-to-speech through the browser's Web Speech API, with recorded audio taking priority. */
export class WebSpeechProvider implements SpeechProvider {
  readonly supported: boolean;
  private synth: SpeechSynthesis | null;
  private voices: VoiceInfo[] = [];
  private raw = new Map<string, SpeechSynthesisVoice>();
  private listeners = new Set<(v: VoiceInfo[]) => void>();
  private audio: HTMLAudioElement | null = null;
  private finishCurrent: (() => void) | null = null;

  constructor() {
    this.synth =
      typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
    this.supported = Boolean(this.synth);
    if (this.synth) {
      this.loadVoices();
      this.synth.addEventListener?.('voiceschanged', () => this.loadVoices());
    }
  }

  private loadVoices() {
    if (!this.synth) return;
    const list = this.synth.getVoices();
    this.raw = new Map(list.map((v) => [v.voiceURI, v]));
    this.voices = list.map((v) => ({
      id: v.voiceURI,
      name: v.name,
      lang: v.lang,
      local: v.localService,
      isDefault: v.default,
    }));
    this.listeners.forEach((cb) => cb(this.voices));
  }

  getVoices(): VoiceInfo[] {
    return this.voices;
  }

  onVoicesChanged(cb: (voices: VoiceInfo[]) => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  stop(): void {
    this.synth?.cancel();
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }
    const finish = this.finishCurrent;
    this.finishCurrent = null;
    finish?.();
  }

  async speak(item: Spoken, opts: SpeakOptions = {}): Promise<void> {
    this.stop();
    const rate = opts.rate ?? 1;
    if (item.audioSrc) return this.playFile(item.audioSrc, rate);
    if (!this.synth) return;

    const text = item.ttsText ?? item.text;
    const voice = pickVoice(this.voices, item.lang, {
      preferredId: opts.voiceId ?? null,
      ...(item.lang === 'en' && opts.accent ? { accent: opts.accent } : {}),
    });
    const native = voice ? this.raw.get(voice.id) : undefined;
    const lang =
      voice?.lang ?? (item.lang === 'en' && opts.accent ? opts.accent : LOCALE[item.lang]);
    // Word highlighting only maps cleanly when the engine reads the displayed text.
    const mapBoundary = !item.ttsText;

    for (const chunk of chunkText(text)) {
      let stopped = false;
      await new Promise<void>((resolve) => {
        const u = new SpeechSynthesisUtterance(chunk.text);
        u.lang = lang;
        u.rate = rate;
        if (native) u.voice = native;
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          clearTimeout(guard);
          resolve();
        };
        // Some engines never fire 'end': resolve after a generous estimate.
        const guard = setTimeout(finish, (chunk.text.length * 140) / rate + 4000);
        this.finishCurrent = () => {
          stopped = true;
          finish();
        };
        u.onend = finish;
        u.onerror = finish;
        if (mapBoundary && opts.onBoundary) {
          u.onboundary = (e) => {
            if (e.name === 'word' || e.name === undefined) {
              opts.onBoundary?.(chunk.offset + e.charIndex, e.charLength ?? 0);
            }
          };
        }
        this.synth!.speak(u);
      });
      if (stopped) return;
    }
    this.finishCurrent = null;
  }

  private playFile(src: string, rate: number): Promise<void> {
    return new Promise((resolve) => {
      const audio = new Audio(src);
      audio.playbackRate = rate;
      this.audio = audio;
      this.finishCurrent = resolve;
      audio.onended = () => resolve();
      audio.onerror = () => resolve();
      audio.play().catch(() => resolve());
    });
  }
}

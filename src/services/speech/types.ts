import type { Spoken } from '../../content/schema/index.ts';

export type { Spoken };
export type EnglishAccent = 'en-US' | 'en-GB' | 'en-IN';

export interface VoiceInfo {
  /** voiceURI: stable id used to remember the learner's choice. */
  id: string;
  name: string;
  /** BCP 47 tag, e.g. de-DE */
  lang: string;
  local: boolean;
  isDefault: boolean;
}

export interface SpeakOptions {
  rate?: number;
  /** English accent preference; ignored for German. undefined = best available. */
  accent?: EnglishAccent;
  /** voiceURI to prefer for this language. */
  voiceId?: string | null;
  /** Word boundary callback (character offsets into the displayed text). */
  onBoundary?: (charIndex: number, charLength: number) => void;
}

/** Swappable engine: Web Speech today, cloud neural TTS or recorded audio later. */
export interface SpeechProvider {
  readonly supported: boolean;
  speak(item: Spoken, opts?: SpeakOptions): Promise<void>;
  stop(): void;
  getVoices(): VoiceInfo[];
  /** Subscribe to voice-list changes; returns an unsubscribe function. */
  onVoicesChanged(cb: (voices: VoiceInfo[]) => void): () => void;
}

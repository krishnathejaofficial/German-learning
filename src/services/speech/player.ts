/**
 * App-level playback controller around the active SpeechProvider.
 * One thing plays at a time; every UI element identifies itself with a `key` so it can show
 * a waveform while it is the one speaking. Playback is always started by a user gesture.
 */
import { create } from 'zustand';
import type { Spoken } from '../../content/schema/index.ts';
import { useSettings } from '../../store/settings.ts';
import type { SpeechProvider, VoiceInfo } from './types.ts';
import { WebSpeechProvider } from './webSpeechProvider.ts';
import { voicesFor } from './voices.ts';

interface SpeechUiState {
  speakingKey: string | null;
  /** Current word, for highlighting inside <Speakable>. */
  boundary: { key: string; start: number; end: number } | null;
  voices: VoiceInfo[];
  voicesReady: boolean;
}

export const useSpeechState = create<SpeechUiState>()(() => ({
  speakingKey: null,
  boundary: null,
  voices: [],
  voicesReady: false,
}));

let provider: SpeechProvider | null = null;

export function getProvider(): SpeechProvider {
  if (!provider) {
    provider = new WebSpeechProvider();
    const update = (voices: VoiceInfo[]) =>
      useSpeechState.setState({
        voices,
        voicesReady: voices.length > 0 || useSpeechState.getState().voicesReady,
      });
    update(provider.getVoices());
    provider.onVoicesChanged(update);
    // Some browsers report no voices at all: stop waiting after a short delay.
    setTimeout(() => useSpeechState.setState({ voicesReady: true }), 2000);
  }
  return provider;
}

/** For tests and future engines (cloud TTS, recorded audio). */
export function setProvider(p: SpeechProvider) {
  provider = p;
}

let generation = 0;

function rateFor(slow?: boolean): number {
  const s = useSettings.getState();
  return slow || s.slowByDefault ? s.slowRate : 1;
}

function optionsFor(item: Spoken, key: string, slow?: boolean) {
  const s = useSettings.getState();
  return {
    rate: rateFor(slow),
    voiceId: item.lang === 'de' ? s.voiceDe : s.voiceEn,
    ...(item.lang === 'en' && s.accent !== 'auto' ? { accent: s.accent } : {}),
    onBoundary: (start: number, len: number) => {
      const text = item.text;
      let end = len > 0 ? start + len : start;
      if (len <= 0) {
        while (end < text.length && /[\p{L}\p{N}]/u.test(text[end]!)) end++;
      }
      useSpeechState.setState({ boundary: { key, start, end } });
    },
  };
}

export async function speak(item: Spoken, opts: { key?: string; slow?: boolean } = {}) {
  const key = opts.key ?? `${item.lang}:${item.text}`;
  const my = ++generation;
  useSpeechState.setState({ speakingKey: key, boundary: null });
  try {
    await getProvider().speak(item, optionsFor(item, key, opts.slow));
  } finally {
    if (generation === my) useSpeechState.setState({ speakingKey: null, boundary: null });
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Play rows of items in order (e.g. German then English per table row) with short pauses.
 * `onRow` is called as each row starts so the UI can highlight it.
 */
export async function playSequence(
  rows: Spoken[][],
  opts: {
    key: string;
    slow?: boolean;
    onRow?: (index: number) => void;
    itemGap?: number;
    rowGap?: number;
  },
) {
  const my = ++generation;
  getProvider().stop();
  useSpeechState.setState({ speakingKey: opts.key, boundary: null });
  try {
    for (let r = 0; r < rows.length; r++) {
      if (generation !== my) return;
      opts.onRow?.(r);
      const row = rows[r]!;
      for (let i = 0; i < row.length; i++) {
        if (generation !== my) return;
        const item = row[i]!;
        await getProvider().speak(item, {
          ...optionsFor(item, opts.key, opts.slow),
          onBoundary: undefined,
        });
        if (generation !== my) return;
        if (i < row.length - 1) await sleep(opts.itemGap ?? 250);
      }
      if (r < rows.length - 1) await sleep(opts.rowGap ?? 650);
    }
  } finally {
    if (generation === my) {
      useSpeechState.setState({ speakingKey: null, boundary: null });
      opts.onRow?.(-1);
    }
  }
}

export function stopSpeech() {
  generation++;
  getProvider().stop();
  useSpeechState.setState({ speakingKey: null, boundary: null });
}

export function useIsSpeaking(key: string): boolean {
  return useSpeechState((s) => s.speakingKey === key);
}

export function useVoiceAvailability() {
  const voices = useSpeechState((s) => s.voices);
  const ready = useSpeechState((s) => s.voicesReady);
  return {
    ready,
    supported: getProvider().supported,
    german: voicesFor(voices, 'de'),
    english: voicesFor(voices, 'en'),
  };
}

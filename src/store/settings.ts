import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { repository } from './repository.ts';

export type ThemePref = 'system' | 'light' | 'dark';
export type AccentPref = 'auto' | 'en-US' | 'en-GB' | 'en-IN';
export type TextSize = 'md' | 'lg' | 'xl';

export interface SettingsState {
  theme: ThemePref;
  /** English accent preference; 'auto' picks the best available English voice. */
  accent: AccentPref;
  /** voiceURI chosen by the learner, or null for automatic selection. */
  voiceDe: string | null;
  voiceEn: string | null;
  /** Default playback: normal or slow. Every audio button also has its own slow control. */
  slowByDefault: boolean;
  slowRate: number;
  /** In-app reduce motion; the OS preference is always honoured as well. */
  reduceMotion: boolean;
  textSize: TextSize;
  dismissedNoGermanVoice: boolean;
  set: (patch: Partial<Omit<SettingsState, 'set' | 'reset'>>) => void;
  reset: () => void;
}

export const SETTINGS_KEY = 'aa-german-settings';

const defaults = {
  theme: 'system' as ThemePref,
  accent: 'auto' as AccentPref,
  voiceDe: null,
  voiceEn: null,
  slowByDefault: false,
  slowRate: 0.65,
  reduceMotion: false,
  textSize: 'md' as TextSize,
  dismissedNoGermanVoice: false,
};

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaults,
      set: (patch) => set(patch),
      reset: () => set(defaults),
    }),
    {
      name: SETTINGS_KEY,
      version: 1,
      storage: createJSONStorage(() => repository),
      partialize: ({ set: _s, reset: _r, ...rest }) => rest,
    },
  ),
);

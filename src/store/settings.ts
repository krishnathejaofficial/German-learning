import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { repository } from './repository.ts';

export type ThemePref = 'system' | 'light' | 'dark';
/** Text size as a percentage of the normal size. */
export const TEXT_SCALE = { min: 50, max: 200, step: 10, normal: 100 } as const;
export const TEXT_SCALE_PRESETS = [50, 75, 90, 100, 110, 125, 150, 175, 200] as const;

/** Keeps a text size inside 50-200% and rounds it to a whole percent. */
export function clampTextScale(value: number): number {
  if (!Number.isFinite(value)) return TEXT_SCALE.normal;
  return Math.round(Math.min(TEXT_SCALE.max, Math.max(TEXT_SCALE.min, value)));
}

export interface SettingsState {
  theme: ThemePref;
  /** In-app reduce motion; the OS preference is always honoured as well. */
  reduceMotion: boolean;
  /** Percentage, 50 to 200. */
  textScale: number;
  set: (patch: Partial<Omit<SettingsState, 'set' | 'reset'>>) => void;
  reset: () => void;
}

export const SETTINGS_KEY = 'aa-german-settings';

const defaults = {
  theme: 'system' as ThemePref,
  reduceMotion: false,
  textScale: TEXT_SCALE.normal as number,
};

type Persisted = typeof defaults;

const OLD_TEXT_SIZES: Record<string, number> = { md: 100, lg: 112, xl: 125 };

/**
 * Version 1 also stored voice and audio preferences; audio was removed in version 2.
 * Version 3 replaced the three text sizes (md, lg, xl) with a percentage (textScale).
 */
export function migrateSettings(persisted: unknown): Persisted {
  const old = (persisted ?? {}) as Partial<Persisted> & { textSize?: string };
  const scale =
    typeof old.textScale === 'number'
      ? old.textScale
      : (OLD_TEXT_SIZES[old.textSize ?? ''] ?? defaults.textScale);
  return {
    theme: old.theme ?? defaults.theme,
    reduceMotion: old.reduceMotion ?? defaults.reduceMotion,
    textScale: clampTextScale(scale),
  };
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaults,
      set: (patch) => set(patch),
      reset: () => set(defaults),
    }),
    {
      name: SETTINGS_KEY,
      version: 3,
      storage: createJSONStorage(() => repository),
      partialize: ({ set: _s, reset: _r, ...rest }) => rest,
      migrate: (persisted) => migrateSettings(persisted),
    },
  ),
);

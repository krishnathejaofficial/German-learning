import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { repository } from './repository.ts';

export type ThemePref = 'system' | 'light' | 'dark';
export type TextSize = 'md' | 'lg' | 'xl';

export interface SettingsState {
  theme: ThemePref;
  /** In-app reduce motion; the OS preference is always honoured as well. */
  reduceMotion: boolean;
  textSize: TextSize;
  set: (patch: Partial<Omit<SettingsState, 'set' | 'reset'>>) => void;
  reset: () => void;
}

export const SETTINGS_KEY = 'aa-german-settings';

const defaults = {
  theme: 'system' as ThemePref,
  reduceMotion: false,
  textSize: 'md' as TextSize,
};

type Persisted = typeof defaults;

/** Version 1 also stored voice and audio preferences; audio was removed in version 2. */
export function migrateSettings(persisted: unknown): Persisted {
  const old = (persisted ?? {}) as Partial<Persisted>;
  return {
    theme: old.theme ?? defaults.theme,
    reduceMotion: old.reduceMotion ?? defaults.reduceMotion,
    textSize: old.textSize ?? defaults.textSize,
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
      version: 2,
      storage: createJSONStorage(() => repository),
      partialize: ({ set: _s, reset: _r, ...rest }) => rest,
      migrate: (persisted) => migrateSettings(persisted),
    },
  ),
);

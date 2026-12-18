import { describe, expect, it } from 'vitest';
import { migrateSettings } from './settings.ts';

describe('migrateSettings', () => {
  it('keeps appearance settings and drops the old audio settings', () => {
    const v1 = {
      theme: 'dark',
      accent: 'en-GB',
      voiceDe: 'x',
      voiceEn: null,
      slowByDefault: true,
      slowRate: 0.65,
      reduceMotion: true,
      textSize: 'lg',
      dismissedNoGermanVoice: true,
    };
    expect(migrateSettings(v1)).toEqual({ theme: 'dark', reduceMotion: true, textSize: 'lg' });
  });

  it('falls back to defaults for missing data', () => {
    expect(migrateSettings(undefined)).toEqual({
      theme: 'system',
      reduceMotion: false,
      textSize: 'md',
    });
  });
});

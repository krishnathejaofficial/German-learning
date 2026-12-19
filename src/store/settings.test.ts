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
    expect(migrateSettings(v1)).toEqual({ theme: 'dark', reduceMotion: true, textScale: 112 });
  });

  it('falls back to defaults for missing data', () => {
    expect(migrateSettings(undefined)).toEqual({
      theme: 'system',
      reduceMotion: false,
      textScale: 100,
    });
  });

  it('keeps a version 3 text size inside 50-200%', () => {
    expect(migrateSettings({ textScale: 150 }).textScale).toBe(150);
    expect(migrateSettings({ textScale: 20 }).textScale).toBe(50);
    expect(migrateSettings({ textScale: 900 }).textScale).toBe(200);
    expect(migrateSettings({ textSize: 'xl' }).textScale).toBe(125);
  });
});

import { describe, expect, it } from 'vitest';
import { chunkText, pickVoice, voicesFor } from './voices.ts';
import type { VoiceInfo } from './types.ts';

const v = (id: string, lang: string, name = id, local = true): VoiceInfo => ({
  id,
  name,
  lang,
  local,
  isDefault: false,
});

const VOICES = [
  v('de-basic', 'de-DE', 'Microsoft Hedda'),
  v('de-neural', 'de-DE', 'Microsoft Katja Online (Natural)', false),
  v('de-at', 'de-AT', 'Austrian'),
  v('en-us', 'en-US', 'Samantha'),
  v('en-gb-google', 'en-GB', 'Google UK English Female', false),
  v('en-in', 'en_IN', 'Rishi'),
  v('fr', 'fr-FR', 'Thomas'),
];

describe('voice selection', () => {
  it('prefers exact de-DE natural voices for German', () => {
    expect(pickVoice(VOICES, 'de')?.id).toBe('de-neural');
    expect(voicesFor(VOICES, 'de').map((x) => x.id)).toEqual(['de-neural', 'de-basic', 'de-at']);
  });

  it('never picks a voice of the wrong language', () => {
    expect(voicesFor(VOICES, 'en').every((x) => x.lang.toLowerCase().startsWith('en'))).toBe(true);
    expect(pickVoice([v('fr', 'fr-FR')], 'de')).toBeUndefined();
  });

  it('respects the English accent preference', () => {
    expect(pickVoice(VOICES, 'en', { accent: 'en-IN' })?.id).toBe('en-in');
    expect(pickVoice(VOICES, 'en', { accent: 'en-US' })?.id).toBe('en-us');
    expect(pickVoice(VOICES, 'en')?.id).toBe('en-gb-google');
  });

  it('uses the chosen voice only when it matches the language', () => {
    expect(pickVoice(VOICES, 'de', { preferredId: 'de-at' })?.id).toBe('de-at');
    expect(pickVoice(VOICES, 'de', { preferredId: 'en-us' })?.id).toBe('de-neural');
    expect(pickVoice(VOICES, 'de', { preferredId: 'missing' })?.id).toBe('de-neural');
  });

  it('falls back to any regional German voice', () => {
    expect(pickVoice([v('de-ch', 'de-CH')], 'de')?.id).toBe('de-ch');
  });
});

describe('chunkText', () => {
  it('keeps short text whole', () => {
    expect(chunkText('Guten Tag!')).toEqual([{ text: 'Guten Tag!', offset: 0 }]);
  });
  it('splits long text at sentence boundaries with correct offsets', () => {
    const text = 'Ich komme aus Indien. '.repeat(12).trim();
    const chunks = chunkText(text, 60);
    expect(chunks.length).toBeGreaterThan(1);
    for (const c of chunks) {
      expect(c.text.length).toBeLessThanOrEqual(60);
      expect(text.slice(c.offset, c.offset + c.text.length)).toBe(c.text);
    }
  });
});

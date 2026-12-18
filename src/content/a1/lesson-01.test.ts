import { describe, expect, it } from 'vitest';
import lesson from './lesson-01.ts';
import { LessonSchema } from '../schema/index.ts';

const json = JSON.stringify(lesson);

/** Every learner-visible `text` value (review fields such as sourceOriginal are excluded). */
function visibleTexts(value: unknown, out: string[] = []): string[] {
  if (Array.isArray(value)) value.forEach((v) => visibleTexts(v, out));
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (k === 'sourceOriginal' || k === 'authorNote' || k === 'notes') continue;
      if (k === 'text' && typeof v === 'string') out.push(v);
      else visibleTexts(v, out);
    }
  }
  return out;
}

describe('A1 lesson 1 content', () => {
  it('is valid', () => {
    expect(LessonSchema.safeParse(lesson).success).toBe(true);
  });

  it('applies the Herr/Frau corrections and keeps the source text for review', () => {
    const texts = visibleTexts(lesson);
    expect(texts).not.toContain('Ich heiße Frau Meier.');
    expect(texts).not.toContain('Ich bin Herr Kumar.');
    expect(texts.some((t) => /^Ich (heiße|bin) (Herr|Frau)\b/.test(t))).toBe(false);
    const intro = lesson.slides.find((s) => s.id === 'introducing');
    if (intro?.type !== 'phrase-pairs') throw new Error('missing slide');
    const meier = intro.items.find((i) => i.id === 'wie-heissen-sie')!;
    expect(meier.response?.de.text).toBe('Ich heiße Meier.');
    expect(meier.response?.sourceOriginal).toBe('Ich heiße Frau Meier.');
    const kumar = intro.items.find((i) => i.id === 'wer-sind-sie')!;
    expect(kumar.response?.de.text).toBe('Mein Name ist Kumar.');
  });

  it('never mentions the publisher', () => {
    expect(json).not.toMatch(/klett|netzwerk/i);
  });

  it('has all 21 numbers and the full alphabet', () => {
    const numbers = lesson.slides.find((s) => s.type === 'number-grid');
    if (numbers?.type !== 'number-grid') throw new Error('missing');
    expect(numbers.items.map((n) => n.value)).toEqual([...Array(21).keys()]);
    const abc = lesson.slides.find((s) => s.type === 'alphabet-explorer');
    if (abc?.type !== 'alphabet-explorer') throw new Error('missing');
    expect(abc.letters).toHaveLength(26);
    expect(abc.special.map((l) => l.lower)).toEqual(['ä', 'ö', 'ü', 'ß']);
  });

  it('ends with the lesson-complete slide', () => {
    expect(lesson.slides.at(-1)?.type).toBe('lesson-complete');
  });
});

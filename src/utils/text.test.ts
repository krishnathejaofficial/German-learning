import { describe, expect, it } from 'vitest';
import { foldGerman, normalise, stripUmlauts, words } from './normalise.ts';
import { levenshtein, similarity } from './levenshtein.ts';

describe('normalise', () => {
  it('ignores case, punctuation and extra spaces but keeps umlauts and ß', () => {
    expect(normalise('  Wie   heißt du? ')).toBe('wie heißt du');
    expect(normalise('Grüß Gott!')).toBe('grüß gott');
    expect(normalise('Freut mich! – Mich auch!')).toBe('freut mich mich auch');
  });
  it('folds special letters', () => {
    expect(foldGerman('heißen, Grüß, Österreich'.toLowerCase())).toBe(
      'heissen, gruess, oesterreich',
    );
    expect(stripUmlauts('zwölf fünf')).toBe('zwolf funf');
  });
  it('splits words', () => {
    expect(words('Ich komme aus Indien.')).toEqual(['ich', 'komme', 'aus', 'indien']);
    expect(words('  ')).toEqual([]);
  });
});

describe('levenshtein', () => {
  it('computes edit distance', () => {
    expect(levenshtein('', '')).toBe(0);
    expect(levenshtein('kommst', 'kommst')).toBe(0);
    expect(levenshtein('kommst', 'komst')).toBe(1);
    expect(levenshtein('heisst', 'heißt')).toBe(2);
    expect(levenshtein('abc', '')).toBe(3);
  });
  it('gives a similarity between 0 and 1', () => {
    expect(similarity('sprichst', 'sprichst')).toBe(1);
    expect(similarity('sprichst', 'sprechst')).toBeCloseTo(0.875);
    expect(similarity('', '')).toBe(1);
  });
});

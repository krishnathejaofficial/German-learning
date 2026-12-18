import type { Letter } from '../../content/schema/index.ts';

export type SpelledChar = { char: string; letter: Letter | null; gap: boolean };

/** Map each character of a name to its German letter (umlauts and ß kept; other accents folded). */
export function spell(name: string, letters: Letter[]): SpelledChar[] {
  const byLower = new Map(letters.map((l) => [l.lower, l]));
  return [...name.normalize('NFC')].map((char) => {
    if (/\s|-/.test(char)) return { char, letter: null, gap: true };
    const lower = char.toLowerCase();
    let letter = byLower.get(lower) ?? null;
    if (!letter) {
      const folded = lower.normalize('NFD').replace(/\p{M}/gu, '');
      letter = byLower.get(folded) ?? null;
    }
    return { char, letter, gap: false };
  });
}

import { describe, expect, it } from 'vitest';
import lesson from '../../content/a1/lesson-01.ts';
import { spell } from './letters.ts';

const abc = lesson.slides.find((s) => s.type === 'alphabet-explorer');
if (abc?.type !== 'alphabet-explorer') throw new Error('alphabet slide missing');
const letters = [...abc.letters, ...abc.special];

describe('spell', () => {
  it('maps a name to German letter names', () => {
    expect(spell('Anjali', letters).map((c) => c.letter?.name)).toEqual([
      'a',
      'enn',
      'yot',
      'a',
      'ell',
      'i',
    ]);
  });
  it('keeps umlauts and ß, folds other accents, marks gaps', () => {
    const r = spell('Jürgen Weiß', letters);
    expect(r[1]!.letter?.name).toBe('ü');
    expect(r[6]!.gap).toBe(true);
    expect(r.at(-1)!.letter?.name).toBe('Eszett');
    expect(spell('José', letters)[3]!.letter?.name).toBe('e');
  });
  it('flags characters outside the alphabet', () => {
    const r = spell('A1', letters);
    expect(r[1]!.letter).toBeNull();
    expect(r[1]!.gap).toBe(false);
  });
});

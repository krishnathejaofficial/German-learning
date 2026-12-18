import { describe, expect, it } from 'vitest';
import { checkAnswer } from './answer.ts';

describe('checkAnswer', () => {
  it('accepts exact answers regardless of case, spaces and punctuation', () => {
    expect(checkAnswer('  heiße ', ['heiße']).verdict).toBe('correct');
    expect(checkAnswer('wie heißt du', ['Wie heißt du?']).verdict).toBe('correct');
  });

  it('accepts ss and ae/oe/ue spellings with a note', () => {
    const r = checkAnswer('heisst', ['heißt']);
    expect(r.verdict).toBe('correct');
    expect(r.note).toMatch(/heißt/);
    expect(checkAnswer('Oesterreich', ['Österreich']).verdict).toBe('correct');
  });

  it('treats missing umlauts or a single s for ß as almost', () => {
    expect(checkAnswer('heist', ['heißt']).verdict).toBe('almost');
    expect(checkAnswer('Osterreich', ['Österreich']).verdict).toBe('almost');
  });

  it('rejects wrong and empty answers', () => {
    expect(checkAnswer('kommt', ['kommst']).verdict).toBe('wrong');
    expect(checkAnswer('', ['kommst']).verdict).toBe('wrong');
  });

  it('matches any accepted alternative', () => {
    expect(
      checkAnswer('In Hyderabad wohnen wir', [
        'Wir wohnen in Hyderabad.',
        'In Hyderabad wohnen wir.',
      ]).verdict,
    ).toBe('correct');
  });
});

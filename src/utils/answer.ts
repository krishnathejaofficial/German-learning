import { foldGerman, normalise, stripUmlauts } from './normalise.ts';

export type AnswerVerdict = 'correct' | 'almost' | 'wrong';

export interface AnswerResult {
  verdict: AnswerVerdict;
  /** The accepted answer the input was matched against (for "the correct spelling is ..."). */
  expected: string;
  /** Plain-English note shown with the verdict, if any. */
  note?: string;
}

const noSharpS = (s: string) => s.replace(/ß/g, 's');

/**
 * Forgiving but honest answer check.
 * - Case, extra spaces and punctuation are ignored.
 * - "ss" for "ß" and "ae/oe/ue" for "ä/ö/ü" count as correct, with a spelling note.
 * - Missing umlauts (or ß typed as a single s) count as "almost".
 */
export function checkAnswer(input: string, accepted: readonly string[]): AnswerResult {
  const given = normalise(input);
  const first = accepted[0] ?? '';
  if (!given) return { verdict: 'wrong', expected: first };

  for (const a of accepted) {
    if (normalise(a) === given) return { verdict: 'correct', expected: a };
  }
  for (const a of accepted) {
    if (foldGerman(normalise(a)) === foldGerman(given)) {
      return {
        verdict: 'correct',
        expected: a,
        note: `The usual spelling is "${a}".`,
      };
    }
  }
  for (const a of accepted) {
    const target = normalise(a);
    const loose = (s: string) => noSharpS(stripUmlauts(s));
    if (loose(target) === loose(given)) {
      return {
        verdict: 'almost',
        expected: a,
        note: 'Check the special letters (ä, ö, ü, ß).',
      };
    }
  }
  return { verdict: 'wrong', expected: first };
}

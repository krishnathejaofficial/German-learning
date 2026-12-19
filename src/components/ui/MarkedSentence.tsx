import { KEY_TEXT, type KeyKind } from './ColourKey.tsx';

export type Mark = { words: string[]; kind: KeyKind };

const norm = (w: string) => w.toLocaleLowerCase('de');

/**
 * A German sentence with chosen words coloured and bold (for example the pronoun pink and the
 * verb orange-red). Each mark colours the first matching word only. Matching ignores case.
 */
export function MarkedSentence({
  text,
  marks,
  lang = 'de',
  className = '',
}: {
  text: string;
  marks: Mark[];
  lang?: 'de' | 'en';
  className?: string;
}) {
  const used = new Set<number>();
  const parts = text.split(/(\p{L}+)/u);
  return (
    <span lang={lang} className={className}>
      {parts.map((part, i) => {
        if (!part) return null;
        const m = marks.findIndex(
          (mk, mi) => !used.has(mi) && mk.words.some((w) => norm(w) === norm(part)),
        );
        if (m < 0) return part;
        used.add(m);
        return (
          <strong key={i} className={`font-extrabold ${KEY_TEXT[marks[m]!.kind]}`}>
            {part}
          </strong>
        );
      })}
    </span>
  );
}

/** "er / sie / es" to ["er", "sie", "es"]. */
export const alternatives = (text: string) =>
  text
    .split('/')
    .map((w) => w.trim())
    .filter(Boolean);

/** The Lesson 1 personal pronouns, so sentences can colour them wherever they appear. */
export const PRONOUN_WORDS = ['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'Sie'];
/** W-question words from Lesson 1. */
export const QUESTION_WORDS = ['wie', 'wo', 'woher', 'was', 'wer', 'welche', 'welcher', 'welches'];

/**
 * The finite verb of a short Lesson 1 sentence: the second word after a question word or a
 * pronoun ("Wie heißt du?", "Ich komme ..."), otherwise the first word ("Sprichst du ...?").
 */
export function verbOf(sentence: string): string {
  const words = sentence.match(/\p{L}+/gu) ?? [];
  const first = (words[0] ?? '').toLowerCase();
  const startsWithSubject =
    QUESTION_WORDS.includes(first) || PRONOUN_WORDS.some((p) => p.toLowerCase() === first);
  return (startsWithSubject ? words[1] : words[0]) ?? '';
}

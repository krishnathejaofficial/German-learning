/** Small constructors that keep lesson files short and language-tagged. */
import type { RichText, Spoken, VocabRow } from './schema/index.ts';

type SpokenExtra = Omit<Spoken, 'text' | 'lang'>;

export const de = (text: string, extra: SpokenExtra = {}): Spoken => ({
  text,
  lang: 'de',
  ...extra,
});
export const en = (text: string, extra: SpokenExtra = {}): Spoken => ({
  text,
  lang: 'en',
  ...extra,
});

/** Rich text: plain strings become English runs, Spoken items keep their language. */
export function rich(...parts: (string | Spoken)[]): RichText {
  return parts.map((p) => (typeof p === 'string' ? en(p) : p)) as RichText;
}

export function row(
  id: string,
  deText: string | Spoken,
  enText: string | Spoken,
  example?: VocabRow['example'],
  extra: Partial<Omit<VocabRow, 'id' | 'de' | 'en' | 'example'>> = {},
): VocabRow {
  return {
    id,
    de: typeof deText === 'string' ? de(deText) : deText,
    en: typeof enText === 'string' ? en(enText) : enText,
    ...(example ? { example } : {}),
    ...extra,
  };
}

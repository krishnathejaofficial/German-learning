/** Small constructors that keep lesson files short and language-tagged. */
import type { RichText, LangText, VocabRow } from './schema/index.ts';

type TextExtra = Omit<LangText, 'text' | 'lang'>;

export const de = (text: string, extra: TextExtra = {}): LangText => ({
  text,
  lang: 'de',
  ...extra,
});
export const en = (text: string, extra: TextExtra = {}): LangText => ({
  text,
  lang: 'en',
  ...extra,
});

/** Rich text: plain strings become English runs, LangText items keep their language. */
export function rich(...parts: (string | LangText)[]): RichText {
  return parts.map((p) => (typeof p === 'string' ? en(p) : p)) as RichText;
}

export function row(
  id: string,
  deText: string | LangText,
  enText: string | LangText,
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

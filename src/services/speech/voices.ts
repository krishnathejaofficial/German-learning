/** Pure voice-ranking logic (unit tested). */
import type { EnglishAccent, VoiceInfo } from './types.ts';
import type { Lang } from '../../content/schema/index.ts';

const QUALITY = /natural|neural|online|google|premium|enhanced/i;

export function normaliseTag(tag: string): string {
  return tag.replace('_', '-').toLowerCase();
}

/** Locales we want, best first. English 'auto' accepts the three supported accents equally. */
export function targetLocales(lang: Lang, accent?: EnglishAccent): string[] {
  if (lang === 'de') return ['de-de'];
  return accent ? [accent.toLowerCase()] : ['en-gb', 'en-us', 'en-in'];
}

/** Higher is better; -1 = wrong language. */
export function scoreVoice(voice: VoiceInfo, lang: Lang, accent?: EnglishAccent): number {
  const tag = normaliseTag(voice.lang);
  if (!tag.startsWith(lang)) return -1;
  let score = targetLocales(lang, accent).includes(tag) ? 100 : 10;
  if (QUALITY.test(voice.name)) score += 20;
  if (!voice.local) score += 2;
  if (voice.isDefault) score += 1;
  return score;
}

export function voicesFor(voices: VoiceInfo[], lang: Lang, accent?: EnglishAccent): VoiceInfo[] {
  return voices
    .map((v) => ({ v, s: scoreVoice(v, lang, accent) }))
    .filter((x) => x.s >= 0)
    .sort((a, b) => b.s - a.s)
    .map((x) => x.v);
}

/** The learner's chosen voice if still installed and of the right language, else the best one. */
export function pickVoice(
  voices: VoiceInfo[],
  lang: Lang,
  opts: { preferredId?: string | null; accent?: EnglishAccent } = {},
): VoiceInfo | undefined {
  if (opts.preferredId) {
    const chosen = voices.find((v) => v.id === opts.preferredId);
    if (chosen && normaliseTag(chosen.lang).startsWith(lang)) return chosen;
  }
  return voicesFor(voices, lang, opts.accent)[0];
}

/**
 * Split long text into chunks at sentence or comma boundaries.
 * Works around Chrome cutting off utterances longer than about 15 seconds.
 */
export function chunkText(text: string, max = 160): { text: string; offset: number }[] {
  if (text.length <= max) return [{ text, offset: 0 }];
  const parts: { text: string; offset: number }[] = [];
  const re = /[^.!?;,]+[.!?;,]*\s*/g;
  let current = '';
  let currentOffset = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (current && current.length + m[0].length > max) {
      parts.push({ text: current.trim(), offset: currentOffset });
      current = '';
    }
    if (!current) currentOffset = m.index;
    current += m[0];
  }
  if (current.trim()) parts.push({ text: current.trim(), offset: currentOffset });
  return parts;
}

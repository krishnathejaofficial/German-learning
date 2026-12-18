/**
 * Lists every Spoken item without `audioSrc` and assigns it a stable, hash-based file name under
 * public/audio/<lang>/. Writes public/audio/manifest.json, ready for native-speaker recordings or
 * pre-generated neural TTS. Dropping a file in place and setting `audioSrc` needs no code change.
 */
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { levels } from '../src/content/registry.ts';
import { isSpoken, walk } from './content-walk.ts';

interface Entry {
  file: string;
  lang: string;
  text: string;
  speak: string;
  lessons: string[];
}

const entries = new Map<string, Entry>();
for (const level of levels) {
  for (const meta of level.lessons) {
    if (meta.status !== 'available' || !meta.load) continue;
    const lesson = (await meta.load()).default;
    walk(lesson, (v) => {
      if (!isSpoken(v) || v.audioSrc) return;
      const speak = v.ttsText ?? v.text;
      const hash = createHash('sha1').update(`${v.lang}\u0000${speak}`).digest('hex').slice(0, 12);
      const file = `/audio/${v.lang}/${hash}.mp3`;
      const e = entries.get(file) ?? { file, lang: v.lang, text: v.text, speak, lessons: [] };
      if (!e.lessons.includes(meta.id)) e.lessons.push(meta.id);
      entries.set(file, e);
    });
  }
}

const list = [...entries.values()].sort(
  (a, b) => a.lang.localeCompare(b.lang) || a.text.localeCompare(b.text, 'de'),
);
const outDir = fileURLToPath(new URL('../public/audio/', import.meta.url));
mkdirSync(outDir, { recursive: true });
writeFileSync(
  `${outDir}manifest.json`,
  `${JSON.stringify({ generated: new Date().toISOString(), count: list.length, items: list }, null, 2)}\n`,
);
const de = list.filter((e) => e.lang === 'de').length;
console.log(
  `${list.length} audio items without a recording (${de} German, ${list.length - de} English).`,
);
console.log('Written to public/audio/manifest.json');

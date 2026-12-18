#!/usr/bin/env node
/**
 * Fails if any emoji or pictographic symbol appears under src/, docs/, public/ (text files),
 * or in the root config and documentation files. The project uses SVG icons only.
 * Allowed: (c) (R) (TM) symbols, which are text characters with an emoji presentation option.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const DIRS = ['src', 'docs', 'public', 'scripts', 'e2e', '.claude'];
const ROOT_FILES = ['CLAUDE.md', 'README.md', 'index.html', 'package.json'];
const TEXT_EXT = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.mjs',
  '.cjs',
  '.css',
  '.html',
  '.md',
  '.json',
  '.svg',
  '.txt',
  '.webmanifest',
  '.py',
]);
const ALLOWED = new Set(['\u00A9', '\u00AE', '\u2122']);

// Extended_Pictographic covers emoji and pictographs; also catch emoji presentation selectors,
// regional indicators (flag emoji) and keycap sequences.
const PATTERN = /\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}]|\u{FE0F}|\u{20E3}/gu;

function* walk(dir) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of entries) {
    if (name === 'node_modules' || name === 'dist') continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) yield* walk(full);
    else if (TEXT_EXT.has(extname(name).toLowerCase())) yield full;
  }
}

const files = [
  ...DIRS.flatMap((d) => [...walk(join(root, d))]),
  ...ROOT_FILES.map((f) => join(root, f)),
];
let problems = 0;
for (const file of files) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    continue;
  }
  text.split(/\r?\n/).forEach((line, i) => {
    for (const m of line.matchAll(PATTERN)) {
      if (ALLOWED.has(m[0])) continue;
      problems++;
      const cp = m[0].codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
      console.error(
        `${relative(root, file)}:${i + 1}:${m.index + 1}  U+${cp}  ${line.trim().slice(0, 80)}`,
      );
    }
  });
}

if (problems) {
  console.error(
    `\n${problems} emoji or pictographic character(s) found. Use lucide-react icons instead.`,
  );
  process.exit(1);
}
console.log(`No emoji found (${files.length} files checked).`);

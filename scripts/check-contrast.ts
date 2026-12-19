/**
 * WCAG contrast check for the design tokens in src/styles/tokens.css.
 * Resolves each theme's semantic tokens to hex and checks every declared pair:
 *   text  >= 4.5:1   (body and small text)
 *   large >= 3.0:1   (headings >= 24px or 18.66px bold)
 *   ui    >= 3.0:1   (borders of controls, focus rings, icons that carry meaning)
 * Exits with code 1 on any failure.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

type Kind = 'text' | 'large' | 'ui';
interface Pair {
  fg: string;
  bg: string;
  kind: Kind;
  use: string;
}

const PAIRS: Pair[] = [
  { fg: '--text', bg: '--bg', kind: 'text', use: 'body text on page' },
  { fg: '--text', bg: '--surface', kind: 'text', use: 'body text on card' },
  { fg: '--text', bg: '--surface-2', kind: 'text', use: 'body text on parchment' },
  { fg: '--text', bg: '--surface-tint', kind: 'text', use: 'body text on tinted surface' },
  { fg: '--text-muted', bg: '--bg', kind: 'text', use: 'muted text on page' },
  { fg: '--text-muted', bg: '--surface', kind: 'text', use: 'muted text on card' },
  { fg: '--text-muted', bg: '--surface-2', kind: 'text', use: 'muted text on parchment' },
  { fg: '--heading', bg: '--bg', kind: 'text', use: 'headings on page' },
  { fg: '--heading', bg: '--surface', kind: 'text', use: 'headings on card' },
  { fg: '--primary', bg: '--bg', kind: 'text', use: 'links on page' },
  { fg: '--primary', bg: '--surface', kind: 'text', use: 'links and pronouns on card' },
  { fg: '--on-primary', bg: '--primary', kind: 'text', use: 'primary button label' },
  { fg: '--on-primary', bg: '--primary-hover', kind: 'text', use: 'primary button label (hover)' },
  { fg: '--on-primary-soft', bg: '--primary-soft', kind: 'text', use: 'chip / current row text' },
  { fg: '--on-accent-soft', bg: '--accent-soft', kind: 'text', use: 'highlight callout text' },
  { fg: '--success', bg: '--surface', kind: 'text', use: 'correct feedback on card' },
  { fg: '--success', bg: '--surface-2', kind: 'text', use: 'correct feedback on parchment' },
  { fg: '--success', bg: '--success-soft', kind: 'text', use: 'correct feedback panel' },
  { fg: '--success', bg: '--bg', kind: 'text', use: 'completed state on page' },
  { fg: '--danger', bg: '--surface', kind: 'text', use: 'incorrect feedback on card' },
  { fg: '--danger', bg: '--danger-soft', kind: 'text', use: 'incorrect feedback panel' },
  { fg: '--text', bg: '--success-soft', kind: 'text', use: 'text in correct feedback' },
  { fg: '--text', bg: '--danger-soft', kind: 'text', use: 'text in incorrect feedback' },
  { fg: '--text', bg: '--accent-soft', kind: 'text', use: 'text in almost feedback' },
  { fg: '--text', bg: '--primary-soft', kind: 'text', use: 'text in answer-shown feedback' },
  { fg: '--lang-de', bg: '--lang-en-soft', kind: 'text', use: 'German on a tinted card' },
  { fg: '--lang-de', bg: '--lang-ex-soft', kind: 'text', use: 'German on a tinted card' },
  { fg: '--lang-de', bg: '--question-soft', kind: 'text', use: 'German on a tinted card' },
  { fg: '--lang-de', bg: '--pronoun-soft', kind: 'text', use: 'German on a tinted card' },
  { fg: '--lang-de', bg: '--ending-soft', kind: 'text', use: 'German on a tinted card' },
  { fg: '--lang-en', bg: '--lang-de-soft', kind: 'text', use: 'English on a tinted card' },
  { fg: '--lang-en', bg: '--lang-ex-soft', kind: 'text', use: 'English on a tinted card' },
  { fg: '--lang-en', bg: '--question-soft', kind: 'text', use: 'English on a tinted card' },
  { fg: '--lang-en', bg: '--pronoun-soft', kind: 'text', use: 'English on a tinted card' },
  { fg: '--lang-en', bg: '--ending-soft', kind: 'text', use: 'English on a tinted card' },
  { fg: '--text', bg: '--lang-en-soft', kind: 'text', use: 'text on a tinted card' },
  { fg: '--text', bg: '--lang-ex-soft', kind: 'text', use: 'text on a tinted card' },
  { fg: '--text', bg: '--question-soft', kind: 'text', use: 'text on a tinted card' },
  { fg: '--text', bg: '--pronoun-soft', kind: 'text', use: 'text on a tinted card' },
  { fg: '--text', bg: '--ending-soft', kind: 'text', use: 'text on a tinted card' },
  { fg: '--text', bg: '--lang-de-soft', kind: 'text', use: 'text on a tinted card' },
  { fg: '--text-muted', bg: '--lang-ex-soft', kind: 'text', use: 'note in example cell' },
  { fg: '--pronoun', bg: '--lang-ex-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--ending', bg: '--lang-ex-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--pronoun', bg: '--pronoun-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--text', bg: '--pronoun-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--pronoun', bg: '--lang-de-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--question', bg: '--lang-de-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--ending', bg: '--lang-de-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--pronoun', bg: '--lang-en-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--ending', bg: '--lang-en-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--pronoun', bg: '--question-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--ending', bg: '--question-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--lang-en', bg: '--question-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--ending', bg: '--surface', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--surface', bg: '--lang-de', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--surface', bg: '--ending', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--text-muted', bg: '--ending-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--text-muted', bg: '--lang-de-soft', kind: 'text', use: 'colour-key tint pair' },
  { fg: '--pronoun', bg: '--surface', kind: 'text', use: 'pronoun colour' },
  { fg: '--lang-de', bg: '--surface', kind: 'text', use: 'German text on card' },
  { fg: '--lang-de', bg: '--surface-2', kind: 'text', use: 'German text on parchment' },
  { fg: '--lang-de', bg: '--lang-de-soft', kind: 'text', use: 'German column label' },
  { fg: '--lang-en', bg: '--surface', kind: 'text', use: 'English text on card' },
  { fg: '--lang-en', bg: '--surface-2', kind: 'text', use: 'English text on parchment' },
  { fg: '--lang-en', bg: '--lang-en-soft', kind: 'text', use: 'English column label' },
  { fg: '--lang-ex', bg: '--surface', kind: 'text', use: 'example text on card' },
  { fg: '--lang-ex', bg: '--surface-2', kind: 'text', use: 'example text on parchment' },
  { fg: '--lang-ex', bg: '--lang-ex-soft', kind: 'text', use: 'example column label' },
  { fg: '--pronoun', bg: '--pronoun-soft', kind: 'text', use: 'pronoun chip' },
  { fg: '--pronoun', bg: '--surface-2', kind: 'text', use: 'pronoun on parchment' },
  { fg: '--question', bg: '--question-soft', kind: 'text', use: 'question-word chip' },
  { fg: '--ending', bg: '--ending-soft', kind: 'text', use: 'verb chip' },
  { fg: '--ending', bg: '--surface-2', kind: 'text', use: 'verb on parchment' },
  { fg: '--lang-de', bg: '--accent-soft', kind: 'text', use: 'German words in a native tip' },
  { fg: '--lang-de', bg: '--primary-soft', kind: 'text', use: 'German words in a grammar note' },
  { fg: '--text-muted', bg: '--lang-de-soft', kind: 'text', use: 'hint on German flashcard' },
  { fg: '--text-muted', bg: '--lang-en-soft', kind: 'text', use: 'hint on English flashcard' },
  { fg: '--lang-en', bg: '--primary-soft', kind: 'text', use: 'English line in a dialogue bubble' },
  { fg: '--text', bg: '--lang-en-soft', kind: 'text', use: 'text on English tint' },
  { fg: '--text', bg: '--lang-de-soft', kind: 'text', use: 'text on German tint' },
  { fg: '--text', bg: '--lang-ex-soft', kind: 'text', use: 'text on example tint' },
  { fg: '--question', bg: '--surface', kind: 'text', use: 'question-word colour' },
  { fg: '--ending', bg: '--surface', kind: 'text', use: 'verb ending colour' },
  { fg: '--border-strong', bg: '--surface', kind: 'ui', use: 'input / control border' },
  { fg: '--border-strong', bg: '--bg', kind: 'ui', use: 'control border on page' },
  { fg: '--focus', bg: '--bg', kind: 'ui', use: 'focus ring on page' },
  { fg: '--focus', bg: '--surface', kind: 'ui', use: 'focus ring on card' },
  { fg: '--primary', bg: '--surface', kind: 'ui', use: 'primary button against card' },
];

// Gold (--accent) is decorative only (ornaments, the current-lesson edge). It never carries
// meaning alone, so it is not checked here; see docs/DECISIONS.md.
const MIN: Record<Kind, number> = { text: 4.5, large: 3, ui: 3 };

const cssPath = fileURLToPath(new URL('../src/styles/tokens.css', import.meta.url));
const css = readFileSync(cssPath, 'utf8');

function block(selectorRe: RegExp): string {
  const m = selectorRe.exec(css);
  if (!m) throw new Error(`Block not found: ${selectorRe}`);
  const start = css.indexOf('{', m.index) + 1;
  const end = css.indexOf('}', start);
  return css.slice(start, end);
}

function decls(src: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const m of src.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out.set(m[1]!, m[2]!.trim());
  return out;
}

const palette = decls(block(/@theme\s*\{/));
const themes = {
  light: decls(block(/\[data-theme='light'\]\s*\{/)),
  dark: decls(block(/\[data-theme='dark'\]\s*\{/)),
};

function resolve(theme: Map<string, string>, token: string, depth = 0): string {
  if (depth > 8) throw new Error(`Cycle resolving ${token}`);
  const v = theme.get(token) ?? palette.get(token);
  if (!v) throw new Error(`Unknown token ${token}`);
  const ref = /^var\((--[\w-]+)\)$/.exec(v);
  if (ref) return resolve(theme, ref[1]!, depth + 1);
  return v;
}

function toRgb(v: string): [number, number, number] {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v);
  if (hex) {
    let h = hex[1]!;
    if (h.length === 3) h = [...h].map((c) => c + c).join('');
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
  }
  throw new Error(`Only opaque hex colours can be contrast-checked, got "${v}"`);
}

function luminance([r, g, b]: [number, number, number]): number {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrast(a: string, b: string): number {
  const la = luminance(toRgb(a));
  const lb = luminance(toRgb(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

let failures = 0;
for (const [name, theme] of Object.entries(themes)) {
  console.log(`\n${name} theme`);
  for (const p of PAIRS) {
    const fg = resolve(theme, p.fg);
    const bg = resolve(theme, p.bg);
    const ratio = contrast(fg, bg);
    const ok = ratio >= MIN[p.kind];
    if (!ok) failures++;
    console.log(
      `  ${ok ? 'PASS' : 'FAIL'}  ${ratio.toFixed(2).padStart(5)}:1  (min ${MIN[p.kind]})  ${p.fg} ${fg} on ${p.bg} ${bg}  [${p.use}]`,
    );
  }
}

if (failures) {
  console.error(`\n${failures} contrast pair(s) failed.`);
  process.exit(1);
}
console.log('\nAll contrast pairs pass.');

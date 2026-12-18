/**
 * Content validation (run by `npm run verify`):
 *  - 4 levels x 12 lessons in the registry, unique ids, numbers 1..12
 *  - every available lesson loads and passes the Zod schema (sections, slide ids, last slide)
 *  - no forbidden publisher strings anywhere in lesson data or registry titles
 *  - every object with `text` also has a valid `lang` (caught by the schema; re-checked here)
 * Also prints the review lists: corrections (sourceOriginal) and additions (origin: 'added').
 */
import { levels, LESSONS_PER_LEVEL } from '../src/content/registry.ts';
import { LessonSchema } from '../src/content/schema/index.ts';
import { isLangText, walk } from './content-walk.ts';

const FORBIDDEN = [/klett/i, /netzwerk/i];
const errors: string[] = [];
const report = process.argv.includes('--report');

if (levels.length !== 4) errors.push(`Expected 4 levels, found ${levels.length}`);
const ids = new Set<string>();
for (const level of levels) {
  if (level.lessons.length !== LESSONS_PER_LEVEL) {
    errors.push(
      `${level.code}: expected ${LESSONS_PER_LEVEL} lessons, found ${level.lessons.length}`,
    );
  }
  level.lessons.forEach((l, i) => {
    if (ids.has(l.id)) errors.push(`Duplicate lesson id ${l.id}`);
    ids.add(l.id);
    if (l.number !== i + 1) errors.push(`${l.id}: number ${l.number} out of order`);
    if (l.status === 'available' && !l.load) errors.push(`${l.id}: available but has no load()`);
    for (const re of FORBIDDEN) {
      if (re.test(`${l.title ?? ''} ${l.subtitle ?? ''}`))
        errors.push(`${l.id}: forbidden string in registry title`);
    }
  });
}

let corrections = 0;
let additions = 0;
for (const level of levels) {
  for (const meta of level.lessons) {
    if (meta.status !== 'available' || !meta.load) continue;
    const lesson = (await meta.load()).default;
    const parsed = LessonSchema.safeParse(lesson);
    if (!parsed.success) {
      for (const issue of parsed.error.issues)
        errors.push(`${meta.id} ${issue.path.join('.')}: ${issue.message}`);
      continue;
    }
    walk(lesson, (v, path) => {
      if (typeof v === 'string') {
        for (const re of FORBIDDEN)
          if (re.test(v)) errors.push(`${meta.id} ${path}: forbidden string "${v}"`);
      }
      if (
        v &&
        typeof v === 'object' &&
        'text' in v &&
        typeof (v as { text: unknown }).text === 'string' &&
        !Array.isArray(v)
      ) {
        if (!('lang' in v) && !('upper' in v)) errors.push(`${meta.id} ${path}: text without lang`);
      }
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        const o = v as Record<string, unknown>;
        if (typeof o.sourceOriginal === 'string') {
          corrections++;
          if (report) {
            const now = isLangText(o) ? o.text : isLangText(o.de) ? o.de.text : '(see path)';
            console.log(`  correction  ${path}\n    PPT: ${o.sourceOriginal}\n    now: ${now}`);
          }
        }
        if (o.origin === 'added') {
          additions++;
          if (report) console.log(`  added       ${path}${isLangText(o) ? `  "${o.text}"` : ''}`);
        }
      }
    });
    console.log(
      `${meta.id}: ${lesson.slides.length} slides, ${lesson.vocabulary.length} vocabulary items - OK`,
    );
  }
}

console.log(
  `${corrections} correction(s) and ${additions} addition(s) flagged for review${report ? '' : ' (run with --report to list them)'}.`,
);
if (errors.length) {
  console.error(`\n${errors.length} content error(s):`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log(`Registry OK: ${levels.length} levels x ${LESSONS_PER_LEVEL} lessons.`);

# Authoring lessons

Every lesson is a single TypeScript data file. Adding a lesson never requires a component change.

## Steps

1. Copy `src/content/_template/lesson-template.ts` to `src/content/<level>/lesson-NN.ts` (for example `src/content/a1/lesson-02.ts`).
2. Fill it in from the source PPT. The PPT is the authority for all lesson text.
3. In `src/content/registry.ts`, give the lesson its title and status:
   ```ts
   buildLevel('a1', 'Beginner', '...', {
     1: { /* lesson 1 */ },
     2: {
       title: 'Titel',
       subtitle: 'English title',
       status: 'available',
       estimatedMinutes: 40,
       load: () => import('./a1/lesson-02.ts'),
     },
   }),
   ```
4. Run `npm run validate:content -- --report` and `npm test`.
5. Write `docs/lesson-NN-analysis.md`. Use `docs/lesson-1-analysis.md` as the model: slide map, differences, corrections, additions, review flags.

## The schema

`src/content/schema/index.ts` holds the Zod schemas; the TypeScript types are inferred from them. A `Lesson` has these parts:

| Field               | Meaning                                                                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `id`                | `<level>-lNN`, for example `a1-l02`                                                                                                                                                              |
| `title`, `subtitle` | `LangText`. The title is German and the subtitle is English.                                                                                                                                     |
| `sections`          | `{ id, title, icon }[]`, shown as the section stepper. Every section must have at least one slide.                                                                                               |
| `slides`            | Ordered. Each slide has a `type`, a unique `id`, a `sectionId`, and the optional `title`, `titleDe`, `intro`, `nativeTip`, `notes` and `sourceSlides`. The last slide must be `lesson-complete`. |
| `outcomes`          | Shown on the outcomes slide, and mapped to self-check statements                                                                                                                                 |
| `vocabulary`        | A flat word bank, used for review and the completion stats                                                                                                                                       |

### Language tagging (critical)

Every piece of learning text carries its language, so it renders with the right `lang` attribute (screen readers, hyphenation, fonts):

```ts
de('Guten Tag!'); // { text: 'Guten Tag!', lang: 'de' }
en('Good day!'); // { text: 'Good day!', lang: 'en' }
rich('Countries with ', de('die'), ' take ', de('aus der'), '.'); // mixed-language line
```

- Never put German inside an English string. If a note mentions a German word, use `rich(...)`.
- Plain strings are allowed only for English UI labels and for English-only usage notes (`example.usage`, `usage`).
- A German sentence followed by its English meaning is stored as two items: `example: { de: de('...'), en: en('...') }`.

### Colour key (renderers)

Content files never set colours. Renderers apply the course colour key from `src/components/ui/ColourKey.tsx`: German blue, English green, Example violet, pronoun pink, verb orange-red, question word amber. A new renderer should use `ColumnHeads` for German / English / Example tables, `KeyLegend` when it colours words inside sentences, and `MarkedSentence` to mark pronouns and verbs.

### Teacher note (optional)

A lesson may set `teacherNote` (`TeacherNoteSchema`): a title, the PPT `sourceSlide`, an intro, `areas` (label plus items) and `notes`. The review slides then show a "Teacher's note and reference" button. Publisher names are not allowed in it either.

### Test mode (renderers)

Vocabulary-style renderers use `useTestMode` and `TestBar` from `src/features/slides/TestMode.tsx`, and `TriRow` from `VocabRowView.tsx`, so the teacher can hide English or German on any of them.

### Provenance

| Field                   | Use                                                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `origin: 'added'`       | Anything not in the source PPT: pronunciation aids, derived practice items, teaching notes, native-script labels |
| `sourceOriginal: '...'` | On a corrected item: the PPT text before the correction                                                          |
| `needsReview: true`     | Needs a teacher's check before going live (for example sound hints)                                              |
| `authorNote` / `notes`  | For authors only; never rendered                                                                                 |
| `sourceSlides: [5]`     | PPT slide numbers the app slide is built from                                                                    |

### Slide types

Renderers that exist today are marked "built". The other types validate, but show a "being prepared" placeholder until their phase.

| Type                                                                                                                                                      | Status    | Key fields                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------- |
| `cover`                                                                                                                                                   | built     | `kicker`, `heading`, `subtitle`, `focus[]`                                       |
| `outcomes`                                                                                                                                                | built     | `lead` (uses `lesson.outcomes`)                                                  |
| `vocab-set`                                                                                                                                               | built     | `items: VocabRow[]`, optional `scenario` (multiple-choice)                       |
| `phrase-pairs`                                                                                                                                            | built     | `items[]: { prompt, promptEn, register, response?, usage? }`                     |
| `country-explorer`                                                                                                                                        | built     | `pattern`, `items[]: { flag, de, en, example, withArticle? }`                    |
| `language-chips`                                                                                                                                          | built     | `sentenceStart`, `joiner`, `items[]` (optional `native` script label), `related` |
| `number-grid`                                                                                                                                             | built     | `items[]: { value, de, irregular?: { note } }`                                   |
| `alphabet-explorer`                                                                                                                                       | built     | `letters[]` (26), `special[]`. A letter is `{ upper, lower, name }`.             |
| `spelling-tool`                                                                                                                                           | built     | `question`, `sampleName`, `related` (uses the lesson's alphabet slide)           |
| `lesson-complete`                                                                                                                                         | built     | `message`                                                                        |
| `pronoun-explorer`, `conjugation`, `rule`, `question-words`, `yes-no-transformer`, `word-order-visualizer`, `formal-informal`, `dialogue`, `exercise-set` | built     | see schema; grammar slides take an optional `check[]` (quick check)              |
| `roleplay`, `study-tips`, `self-check`                                                                                                                    | built     | see schema; roleplay steps take optional `formalPrompts[]`                       |
| `sound-spotlight`                                                                                                                                         | not built | needs audio, which the client removed                                            |

Exercise items (`fill-blank`, `multiple-choice`, `reorder-words`, `match-pairs`, `sort-categories`, `true-false`) all have renderers. Typed answers (`fill-blank`, `reorder-words`) accept `accepted[]` alternatives; "ss" for ß and "ae/oe/ue" for umlauts count as correct with a spelling note, and a missing umlaut counts as "Almost". For `fill-blank`, the full sentence (`fullAnswer`) is accepted too.

## Worked example: one vocabulary slide

PPT row: `Hallo! | Hello! | Informal: Hallo, Anna! – Hello, Anna!`

```ts
row(
  'hallo',
  'Hallo!',
  'Hello!',
  { usage: 'Informal', de: de('Hallo, Anna!'), en: en('Hello, Anna!') },
  { tags: ['informal'] },
);
```

A corrected row keeps the original text:

```ts
response: { de: de('Ich heiße Meier.'), sourceOriginal: 'Ich heiße Frau Meier.' }
```

A teaching note that is not in the PPT:

```ts
nativeTip: [
  {
    kind: 'native-tip',
    title: 'Herr and Frau are for other people',
    origin: 'added',
    body: [rich('Use ', de('Herr'), ' or ', de('Frau'), ' for other people, not for yourself.')],
  },
];
```

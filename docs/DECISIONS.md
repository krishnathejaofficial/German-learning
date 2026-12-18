# Decisions

Decisions made without asking, as the brief allows. Newest phase at the top of each list.

## Phase 1

### Tooling and versions

| Decision                                                                                                           | Why                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **TypeScript pinned to 6.0.3**, not 7.x                                                                            | typescript-eslint 8.76 (the latest) declares `typescript >=4.8.4 <6.1.0`. TS 7 would break linting. Revisit when typescript-eslint supports 7. |
| React 19.3, React Router 8.5, Vite 8.4, Tailwind 4.3, Zod 4.6, Zustand 5.1, Vitest 5.1, Playwright 1.66, ESLint 10 | Latest stable versions at setup time (2026-12-18), checked for mutual peer compatibility. All pinned exactly in package.json.                  |
| `motion` package (`motion/react`) instead of `framer-motion`                                                       | It is the same library under its current name. `framer-motion` is the legacy alias.                                                            |
| Node 25 works but Vitest declares `^22.12 \|\| ^24 \|\| >=26`                                                      | npm prints an engine warning on Node 25, but all tests pass. Node 24 LTS is recommended for CI.                                                |
| Git repository initialised, nothing committed                                                                      | Husky needs a git repo. Commits are left to you.                                                                                               |
| Zod runs at runtime only in development                                                                            | The production bundle does not ship Zod. `npm run validate:content` checks all content at build time.                                          |
| Flag SVGs are never inlined (`?no-inline`)                                                                         | Otherwise Vite inlines about 270 small flags as base64 into the slide chunk (218 kB). Now only the flags shown are downloaded.                 |

### Brand and design

| Decision                                                                            | Why                                                                                                                                                                                                |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sampled `brand-ink #024143` (wordmark) and `brand-navy #041F5D` (tagline)           | These are the median dark pixels of each text row of the logo PNG (`scripts/process-logo.py`).                                                                                                     |
| Logo mark background removed with a round morphological closing (radius 20 px)      | The white gaps between the swirls form the "A", so a simple white key would erase the letter. The closing fills the narrow gaps and leaves the wide outer background transparent.                  |
| `teal-700` changed from `#08797F` to `#07737A`                                      | `#08797F` on parchment measured 4.48:1, which fails the 4.5:1 minimum. The new shade passes everywhere.                                                                                            |
| Added `royal-700`, `royal-200`, `teal-300`, `flame-300`, `mist-300`                 | Needed for hover states and for success/danger/muted text on the dark theme, all contrast-checked.                                                                                                 |
| Dark theme primary is gold (`gold-400`) with midnight text                          | The brief's dark theme is midnight + ivory + gold, and royal blue on midnight cannot reach 3:1.                                                                                                    |
| Gold is never used for meaning                                                      | Gold on white is 2.25:1. The current lesson is also marked by a tinted background, a play icon, screen-reader text and `aria-current`, so the gold edge is decorative and is not contrast-checked. |
| Lining numerals for Playfair Display                                                | Playfair's default old-style "1" makes "A1" read as "Ai".                                                                                                                                          |
| Header on screens below 640 px: mark, a shrinking wordmark and a compact level menu | The four-chip level switcher plus the wordmark does not fit in 390 px.                                                                                                                             |

### Content model

| Decision                                                                                                        | Why                                                                                                                              |
| --------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| All 23 slide types are declared in the schema; 22 have renderers (all but `sound-spotlight`)                    | The content format is stable from the start. Types without a renderer show a "being prepared" placeholder instead of crashing.   |
| A lesson lists only the sections that have slides; the schema requires every section to have at least one slide | Lesson 1 now has Welcome, Vocabulary, Grammar, Numbers and Alphabet, Dialogues, Practice, Speaking, Review.                      |
| Alphabet split into two slides: letter grid (`alphabet-explorer`) and spelling tool (`spelling-tool`)           | One concept per screen.                                                                                                          |
| Option feedback and number notes are `RichText`, not strings                                                    | Both contain German words, which must be language-tagged.                                                                        |
| Derived sentences ("Ich komme aus ...", "Ich spreche ...") are built at runtime and tagged `origin: 'added'`    | They are practice items formed only from PPT words and the PPT's own patterns. They are listed in lesson-1-analysis.md.          |
| Outcomes lead text kept verbatim: "learners should be able to"                                                  | The PPT is the authority, even for English wording. Rewording it to "you will be able to" is a one-line change if you prefer it. |

### Full PPT coverage (2026-12-18)

Every learner-facing PPT slide (1 to 29) is built. The slide map is in lesson-1-analysis.md.

| Decision                                                                                                                                      | Why                                                                                                                                                                                                                                                                              |
| --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PPT slide 30 (teacher's note) is not shown                                                                                                    | The brief forbids it: it is publisher material for teachers.                                                                                                                                                                                                                     |
| No `sound-spotlight` slide                                                                                                                    | It is not a PPT slide and it depends on audio, which the client removed.                                                                                                                                                                                                         |
| Typed answers are checked with `checkAnswer` (`src/utils/answer.ts`): exact, spelling variant (ss, ae/oe/ue) or "Almost" for a missing umlaut | Learners without a German keyboard are not punished; on-screen ä ö ü ß keys are offered too.                                                                                                                                                                                     |
| Practice 2 ("make questions") is typed, with the PPT words as tap tiles                                                                       | The verb form changes (wohnen to wohnst), so pure drag-to-reorder would not work. Also avoids drag-and-drop accessibility problems.                                                                                                                                              |
| Grammar slides end with a short "Quick check" built from that slide's own examples                                                            | One concept per screen, checked straight away; items are `origin: 'added'`.                                                                                                                                                                                                      |
| The client is a teacher who presents the lessons in class                                                                                     | Every practice set has a "Show answer key" button (PPT slides 24 and 25 are answer keys). Vocabulary slides show the full PPT table first, then a labelled "Your turn" activity. "Show answer" fills the gap with the correct word and keeps the learner's attempt, crossed out. |
| Exercises never block Next                                                                                                                    | Self-learners can skip and come back; the exercise set offers "Retry only the ones I missed".                                                                                                                                                                                    |
| Role-plays are a step guide for pairs (no recording)                                                                                          | No audio; the teacher listens in class.                                                                                                                                                                                                                                          |
| Study-tip and self-check ticks are saved (`ticks` in progress, `PROGRESS_VERSION` 2)                                                          | A learner's checklist should survive a reload. `migrateProgress` adds empty ticks to v1 data.                                                                                                                                                                                    |

### Audio (removed 2026-12-18)

The client decided the app has **no audio at all**: the teacher pronounces everything in class. This replaces the brief's voice requirements (de-DE and English TTS, slow mode, Listen to all, voice picker, no-German-voice notice, `audioSrc`, the audio manifest, Space to play).

| Decision                                                                                                     | Why                                                                                                       |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| The speech service, every play and slow button, Listen to all and the voice settings were deleted            | Client request. Nothing is kept behind a flag, so there is no dead code to maintain.                      |
| `Spoken` was renamed `LangText` and lost `ttsText` and `audioSrc`                                            | The language tag still matters: it sets `lang` for screen readers, hyphenation and fonts.                 |
| The `listen-and-pick`, `listen-and-type` and `speak-it` exercise kinds were removed from the schema          | They cannot work without audio. No lesson used them yet.                                                  |
| Numbers: "Count along" removed; the listening quiz became a reading quiz (German word shown, pick the digit) | Count along only made sense with a voice. The reading quiz keeps a self-check using the same PPT numbers. |
| Alphabet tiles and the spelling tool are display-only and show the PPT letter names                          | The letter names are what the teacher reads from.                                                         |
| Settings store bumped to version 2; `migrateSettings` drops the old voice preferences                        | Learners who used the earlier build keep their theme, motion and text-size choices.                       |

### Player and navigation

| Decision                                                                                                                        | Why                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Unlock mode `'free'` (the `courseConfig.unlockMode` flag in registry.ts)                                                        | This is the brief's default for open question 2. `'sequential'` adds a locked state.      |
| The player resumes at the last slide; "Review this lesson" starts again from slide 1 (`?review=1`)                              | Resume is required; review must not lose that position.                                   |
| Swipe works for touch and pen only; mouse drags are ignored                                                                     | Swipes inside `[data-no-swipe]`, inputs and horizontally scrollable areas are left alone. |
| The completion page redirects to the lesson if it has not been marked completed                                                 | This prevents a fake "completed" screen from a typed URL.                                 |
| A completed lesson stays "completed" in the sidebar while open; the open lesson is shown by highlight and `aria-current="page"` | Before this change, the open lesson always showed as "current", even after completion.    |
| XP: 50 for completing a lesson, 5 for the first correct answer per check                                                        | XP is stored now. It is shown in the UI in Phase 3 (subtle gamification).                 |

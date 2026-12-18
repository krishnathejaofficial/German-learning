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

| Decision                                                                                                        | Why                                                                                                                                              |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| All 23 slide types are declared in the schema now, with 10 renderers in Phase 1                                 | The content format is stable from the start. Types without a renderer show a "being prepared" placeholder instead of crashing.                   |
| A lesson lists only the sections that have slides; the schema requires every section to have at least one slide | Phase 1 shows Welcome, Vocabulary, Numbers and Alphabet, Review. Phase 2 adds Grammar, Dialogues, Practice and Speaking along with their slides. |
| Alphabet split into two slides: letter grid (`alphabet-explorer`) and spelling tool (`spelling-tool`)           | One concept per screen.                                                                                                                          |
| Option feedback and number notes are `RichText`, not strings                                                    | Both contain German words, which must be language-tagged.                                                                                        |
| Derived sentences ("Ich komme aus ...", "Ich spreche ...") are built at runtime and tagged `origin: 'added'`    | They are practice items formed only from PPT words and the PPT's own patterns. They are listed in lesson-1-analysis.md.                          |
| Outcomes lead text kept verbatim: "learners should be able to"                                                  | The PPT is the authority, even for English wording. Rewording it to "you will be able to" is a one-line change if you prefer it.                 |

### Speech

| Decision                                                                                                               | Why                                                                                                                                                             |
| ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English accent default: **best available** (en-GB, en-US and en-IN rank equally; natural or neural voices win the tie) | This is the brief's fallback for open question 1. The accent and the exact voice can be changed in Settings.                                                    |
| A slow button (snail icon) sits next to every play button, plus a global default speed                                 | The brief asks for a speed toggle beside every audio button. A separate button is one tap and is clearer than a toggle state. Slow rate is 0.65.                |
| Letter names use German spellings as `ttsText` (Be, Ce, Jot, Vau, We, Ix, Ypsilon, Zett ...)                           | A de-DE voice reads these as the letter names. The display shows the PPT respellings. **Not yet verified by ear**, see lesson-1-analysis.md.                    |
| Space plays the slide's primary audio ("Listen to all", the cover title, count-along, spelling)                        | A slide registers its primary audio through `usePrimaryAudio`. Space is ignored when focus is on a button, link or input, so those keep their native behaviour. |
| Long text is split at sentence and comma boundaries (160 characters)                                                   | This works around Chrome cutting off long utterances. A timeout guard also covers engines that never fire `end`.                                                |

### Player and navigation

| Decision                                                                                                                        | Why                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Unlock mode `'free'` (the `courseConfig.unlockMode` flag in registry.ts)                                                        | This is the brief's default for open question 2. `'sequential'` adds a locked state.      |
| The player resumes at the last slide; "Review this lesson" starts again from slide 1 (`?review=1`)                              | Resume is required; review must not lose that position.                                   |
| Swipe works for touch and pen only; mouse drags are ignored                                                                     | Swipes inside `[data-no-swipe]`, inputs and horizontally scrollable areas are left alone. |
| The completion page redirects to the lesson if it has not been marked completed                                                 | This prevents a fake "completed" screen from a typed URL.                                 |
| A completed lesson stays "completed" in the sidebar while open; the open lesson is shown by highlight and `aria-current="page"` | Before this change, the open lesson always showed as "current", even after completion.    |
| XP: 50 for completing a lesson, 5 for the first correct answer per check                                                        | XP is stored now. It is shown in the UI in Phase 3 (subtle gamification).                 |

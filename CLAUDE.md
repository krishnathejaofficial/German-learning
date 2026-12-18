# Avinya Astra German

A premium, calm German course for self-learners. There are 4 levels (A1, A2, B1, B2), each with exactly 12 lessons, and each lesson is a slide-based interactive player with German and English audio.

## Stack

- Vite 8, React 19, TypeScript 6.0 (strict). Pinned below 6.1 because of typescript-eslint, see docs/DECISIONS.md.
- React Router 8, data routers (`createBrowserRouter`). Lessons load through a route loader that uses dynamic `import()`.
- Tailwind CSS 4, CSS-first. There is no tailwind.config.js. Tokens live in `src/styles/tokens.css`.
- Motion (`motion/react`, formerly Framer Motion), Zustand 5 with `persist`, Zod 4, lucide-react, flag-icons, @dnd-kit (Phase 2).
- Vitest + React Testing Library, Playwright, ESLint 10 (flat config), Prettier, Husky.

## Commands

| Command                    | What it does                                                                                    |
| -------------------------- | ----------------------------------------------------------------------------------------------- |
| `npm run dev`              | Dev server on http://localhost:5173 (lesson content is Zod-validated on load)                   |
| `npm run verify`           | All quality gates: typecheck, lint, prettier, emoji, contrast, content, unit, e2e               |
| `npm test`                 | Vitest unit tests                                                                               |
| `npm run e2e`              | Playwright smoke test (builds, serves on :4173; desktop and mobile)                             |
| `npm run validate:content` | Registry 4 x 12, schema, forbidden strings. Add `-- --report` to list corrections and additions |
| `npm run check:contrast`   | WCAG AA check of the token pairs in both themes                                                 |
| `npm run check:emoji`      | Fails on any emoji or pictograph in src, docs, public, scripts, e2e, .claude                    |
| `npm run audio:manifest`   | Writes public/audio/manifest.json (every spoken item without a recording)                       |

Brand assets are regenerated with `python -I -X utf8 scripts/process-logo.py "source-material/Avinya Astra Logo Design.png"` (needs Pillow).

## Folder structure

```
source-material/          read-only inputs (PPT, logo). Never ship or import from here.
src/app/                  router, loaders, ThemeSync, layout (Header, LessonList, LevelLayout), pages
src/components/ui/        Button, Callout, Drawer, ProgressRing, Tabs, Badge, Flag, Logo, RichText ...
src/components/speech/    SpeakButton, Speakable, ListenAll, VoiceNotice
src/content/              registry.ts, schema/, helpers.ts, a1/lesson-01.ts, _template/
src/features/             lesson-player, slides, numbers, alphabet, exercises, course
src/services/speech/      SpeechProvider interface, WebSpeechProvider, voice ranking, player
src/store/                progress (persisted, versioned), settings, ui, repository
src/utils/                normalise, levenshtein, format
scripts/                  check-no-emoji, check-contrast, validate-content, audio-manifest, process-logo
docs/                     AUTHORING.md, DECISIONS.md, lesson-1-analysis.md
```

## Rules

1. **No emojis anywhere.** This covers code, comments, UI text, data, docs and commit messages. Use lucide-react icons, and SVG flags from flag-icons. `npm run check:emoji` enforces it.
2. **Content is data.** To add a lesson, add one content file and change its registry entry. Never touch components for content. Slide types are a Zod discriminated union in `src/content/schema/index.ts`, and each type has one renderer in `src/features/lesson-player/SlideRenderer.tsx`.
3. **Language tagging.** Anything that can be spoken is a `Spoken` (`{ text, lang: 'de' | 'en', ttsText?, audioSrc? }`), never a bare string.
   - Mixed-language text is `RichText` (an array of `Spoken` runs). Build it with `rich('English ', de('Deutsch'), ' more English')`.
   - Plain strings are only for English UI labels and English usage notes that contain no German.
   - German text is always rendered with `lang="de"`, usually through `<Speakable>` or `<SpeakButton>`.
4. **Never invent German content.** The source PPT is the authority. The only allowed additions are:
   - pronunciation aids (`ttsText`)
   - derived practice items
   - line-by-line translations given in the brief
   - clearly flagged teaching notes

   Mark every addition `origin: 'added'`. A corrected item keeps `sourceOriginal`. List both in the lesson's analysis doc.

5. **No publisher names.** "Klett" and "Netzwerk" must not appear in learner-visible content; the validator fails on them. The course is "Avinya Astra German".
6. **Accessibility.**
   - Meet WCAG 2.2 AA. Never signal state by colour alone: always add an icon and text.
   - Gold (`--accent`) is decoration only.
   - Touch targets are at least 44 px.
   - Every icon-only control has a label.
   - Respect `prefers-reduced-motion` and the in-app setting (`MotionConfig` plus the CSS in `src/styles/index.css`).
7. **Colours.** Use only semantic tokens in components (`bg-surface`, `text-muted`, `text-primary`, `border-line` ...). Use raw palette classes only for always-dark surfaces such as the cover hero. If you add a text/background pair, add it to `scripts/check-contrast.ts`.
8. **Persistence.** Components never touch localStorage. They go through the Zustand stores, which persist through `ProgressRepository` (`src/store/repository.ts`). If you change the persisted progress shape, bump `PROGRESS_VERSION` and extend `migrateProgress`.
9. **Speech.** Always go through `src/services/speech/player.ts` (`speak`, `playSequence`, `stopSpeech`). Never auto-play: audio starts only from a user gesture.
10. **Do not commit** unless asked. Run `npm run verify` before handing work back.

## Adding a lesson

Use the `/add-lesson` command (`.claude/commands/add-lesson.md`). For the schema and a worked example, see docs/AUTHORING.md.

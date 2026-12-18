---
description: Add a lesson from a source PPT (analyse, write content, register, validate)
argument-hint: <level> <lesson number> <path to .pptx>
---

Add a lesson to Avinya Astra German from a source PowerPoint. Arguments: $ARGUMENTS (level such as a1, lesson number 1 to 12, path to the .pptx).

Read CLAUDE.md and docs/AUTHORING.md first. Follow them exactly.

1. **Extract the PPT.** Use python-pptx: all text boxes, tables (row by row) and notes, slide by slide. Run Python with `-I -X utf8`. Keep the raw extraction in the scratchpad; do not commit it.
2. **Write an analysis.** Create `docs/lesson-NN-analysis.md` modelled on `docs/lesson-1-analysis.md`:
   - a slide map (PPT slide to app slide type)
   - differences from any brief
   - content errors found in the source, and the proposed corrections
   - additions
   - review flags
3. **Create the lesson file.** Copy `src/content/_template/lesson-template.ts` to `src/content/<level>/lesson-NN.ts`.
   - Use only the existing slide types from `src/content/schema/index.ts`. Keep the PPT's teaching order.
   - Every spoken text is `de()` or `en()`. Mixed lines use `rich()`.
4. **Register the lesson.** In `src/content/registry.ts`, set the lesson's `title`, `subtitle`, `status: 'available'`, `estimatedMinutes` and `load: () => import('./<level>/lesson-NN.ts')`.
5. **Validate.** Run `npm run validate:content -- --report`, `npm run typecheck`, `npm test` and `npm run check:emoji`. Fix everything until they pass.
6. **Report source errors for review.** List every content error you found in the source, both in the analysis doc and in your reply.
   - Do not silently change source text.
   - A correction keeps `sourceOriginal`.
   - A doubtful item stays as in the source, with a review note.
7. **Never invent facts.** Add nothing beyond the PPT except:
   - pronunciation aids (`ttsText`)
   - derived practice items built only from the PPT's words and patterns
   - clearly flagged teaching notes

   Every addition gets `origin: 'added'` and is listed under "Additions not in the PPT".

Never use the publisher's name or reuse its footers. Never use emojis. Stop after validation and summarise what was added, what was corrected and what needs review.

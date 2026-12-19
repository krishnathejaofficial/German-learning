/**
 * Content schema for every lesson in the course.
 * Zod schemas are the single source of truth; TypeScript types are inferred from them.
 *
 * Rules (see docs/AUTHORING.md):
 * - Anything that can be spoken is a `LangText` with an explicit `lang`. Never a bare string.
 * - Mixed-language lines are stored as several `LangText` runs (`RichText`), never one string.
 * - Items corrected against the source keep `sourceOriginal`; items not in the source carry
 *   `origin: 'added'` so they can be listed for review automatically.
 *
 * Imports here must stay relative and free of browser-only code: scripts import this file.
 */
import { z } from 'zod';

/* ------------------------------------------------------------------ basics */

export const LangSchema = z.enum(['de', 'en']);
export type Lang = z.infer<typeof LangSchema>;

export const ProvenanceFields = {
  /** 'added' = not in the source PPT (derived item, teaching note). */
  origin: z.enum(['source', 'added']).optional(),
  /** The source text before a correction was applied (Appendix B style corrections). */
  sourceOriginal: z.string().optional(),
  /** Needs review by a German teacher before going live. */
  needsReview: z.boolean().optional(),
  /** Author-facing note. Never shown to learners. */
  authorNote: z.string().optional(),
};

export const LangTextSchema = z
  .object({
    text: z.string().min(1),
    lang: LangSchema,
    ...ProvenanceFields,
  })
  .strict();
export type LangText = z.infer<typeof LangTextSchema>;

/** Inline mixed-language text, rendered as runs; each run carries its language. */
export const RichTextSchema = z.array(LangTextSchema).min(1);
export type RichText = z.infer<typeof RichTextSchema>;

export const IconNameSchema = z.enum([
  'book-open',
  'hand',
  'message-circle',
  'spell-check',
  'graduation-cap',
  'mic',
  'globe',
  'languages',
  'hash',
  'list-checks',
  'users',
  'sparkles',
  'flag',
  'puzzle',
  'lightbulb',
  'trophy',
  'clock',
  'school',
  'type',
  'ear',
  'pen-line',
  'repeat',
  'check-circle',
]);
export type IconName = z.infer<typeof IconNameSchema>;

export const CalloutSchema = z
  .object({
    kind: z.enum(['native-tip', 'note', 'grammar', 'culture']),
    title: z.string().min(1),
    body: z.array(RichTextSchema).min(1),
    ...ProvenanceFields,
  })
  .strict();
export type Callout = z.infer<typeof CalloutSchema>;

export const RegisterSchema = z.enum(['formal', 'informal', 'neutral']);
export type Register = z.infer<typeof RegisterSchema>;

export const TagSchema = z.enum(['regional', 'formal', 'informal']);

/** A German term with its English meaning and an optional example or usage note. */
export const VocabRowSchema = z
  .object({
    id: z.string().min(1),
    de: LangTextSchema,
    en: LangTextSchema,
    example: z
      .object({
        de: LangTextSchema.optional(),
        en: LangTextSchema.optional(),
        /** Plain English usage note (not spoken as German). */
        usage: z.string().optional(),
        ...ProvenanceFields,
      })
      .strict()
      .optional(),
    tags: z.array(TagSchema).optional(),
    ...ProvenanceFields,
  })
  .strict();
export type VocabRow = z.infer<typeof VocabRowSchema>;

/* ------------------------------------------------------- exercise items */

const ExerciseBase = {
  id: z.string().min(1),
  prompt: RichTextSchema.optional(),
  hint: RichTextSchema.optional(),
  explanation: RichTextSchema.optional(),
  ...ProvenanceFields,
};

export const ExerciseItemSchema = z.discriminatedUnion('kind', [
  z
    .object({
      kind: z.literal('fill-blank'),
      ...ExerciseBase,
      /** Sentence with a single '___' marking the blank. */
      sentence: LangTextSchema,
      cue: z.string().optional(),
      accepted: z.array(z.string().min(1)).min(1),
      fullAnswer: LangTextSchema,
    })
    .strict(),
  z
    .object({
      kind: z.literal('multiple-choice'),
      ...ExerciseBase,
      options: z
        .array(
          z
            .object({
              text: LangTextSchema,
              correct: z.boolean(),
              feedback: RichTextSchema.optional(),
            })
            .strict(),
        )
        .min(2),
    })
    .strict(),
  z
    .object({
      kind: z.literal('reorder-words'),
      ...ExerciseBase,
      tiles: z.array(z.string().min(1)).min(2),
      accepted: z.array(z.string().min(1)).min(1),
      answer: LangTextSchema,
    })
    .strict(),
  z
    .object({
      kind: z.literal('match-pairs'),
      ...ExerciseBase,
      pairs: z.array(z.object({ left: LangTextSchema, right: LangTextSchema }).strict()).min(2),
    })
    .strict(),
  z
    .object({
      kind: z.literal('sort-categories'),
      ...ExerciseBase,
      categories: z.array(z.object({ id: z.string(), label: LangTextSchema }).strict()).min(2),
      cards: z.array(z.object({ text: LangTextSchema, categoryId: z.string() }).strict()).min(2),
    })
    .strict(),
  z
    .object({
      kind: z.literal('true-false'),
      ...ExerciseBase,
      statement: RichTextSchema,
      answer: z.boolean(),
    })
    .strict(),
]);
export type ExerciseItem = z.infer<typeof ExerciseItemSchema>;

/* ------------------------------------------------------------------ slides */

const SlideBase = {
  id: z.string().min(1),
  sectionId: z.string().min(1),
  /** English heading shown above the slide. */
  title: z.string().optional(),
  /** Optional German heading, spoken on tap. */
  titleDe: LangTextSchema.optional(),
  intro: RichTextSchema.optional(),
  nativeTip: z.array(CalloutSchema).optional(),
  /** Author-facing notes; never rendered. */
  notes: z.string().optional(),
  /** PPT slide numbers this slide is built from (traceability). */
  sourceSlides: z.array(z.number().int().positive()).optional(),
  ...ProvenanceFields,
};

const CoverSlide = z
  .object({
    type: z.literal('cover'),
    ...SlideBase,
    kicker: LangTextSchema,
    heading: LangTextSchema,
    subtitle: LangTextSchema,
    focus: z.array(z.object({ label: z.string(), icon: IconNameSchema }).strict()).min(1),
  })
  .strict();

const OutcomesSlide = z
  .object({
    type: z.literal('outcomes'),
    ...SlideBase,
    lead: z.string(),
  })
  .strict();

const VocabSetSlide = z
  .object({
    type: z.literal('vocab-set'),
    ...SlideBase,
    items: z.array(VocabRowSchema).min(1),
    /** Optional "what would you say?" scenario check (derived, origin: 'added'). */
    scenario: ExerciseItemSchema.optional(),
  })
  .strict();

const PhrasePairsSlide = z
  .object({
    type: z.literal('phrase-pairs'),
    ...SlideBase,
    items: z
      .array(
        z
          .object({
            id: z.string(),
            prompt: LangTextSchema,
            promptEn: LangTextSchema,
            register: RegisterSchema,
            response: z
              .object({
                de: LangTextSchema,
                en: LangTextSchema.optional(),
                ...ProvenanceFields,
              })
              .strict()
              .optional(),
            usage: z.string().optional(),
            ...ProvenanceFields,
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const CountryExplorerSlide = z
  .object({
    type: z.literal('country-explorer'),
    ...SlideBase,
    pattern: RichTextSchema,
    items: z
      .array(
        z
          .object({
            id: z.string(),
            /** flag-icons code, e.g. 'de', 'gb-eng' */
            flag: z.string().min(2),
            de: LangTextSchema,
            en: LangTextSchema,
            example: LangTextSchema,
            /** Countries with an article take "aus der" */
            withArticle: z.boolean().optional(),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const LanguageChipsSlide = z
  .object({
    type: z.literal('language-chips'),
    ...SlideBase,
    sentenceStart: LangTextSchema,
    joiner: LangTextSchema,
    items: z
      .array(
        z
          .object({
            id: z.string(),
            de: LangTextSchema,
            en: LangTextSchema,
            example: LangTextSchema,
            native: z
              .object({
                text: z.string(),
                lang: z.string().min(2),
                dir: z.enum(['ltr', 'rtl']).optional(),
                ...ProvenanceFields,
              })
              .strict()
              .optional(),
          })
          .strict(),
      )
      .min(1),
    related: z.array(VocabRowSchema).optional(),
  })
  .strict();

const PronounExplorerSlide = z
  .object({
    type: z.literal('pronoun-explorer'),
    ...SlideBase,
    items: z
      .array(
        z
          .object({
            id: z.string(),
            de: LangTextSchema,
            en: LangTextSchema,
            example: LangTextSchema,
          })
          .strict(),
      )
      .min(1),
    check: z.array(ExerciseItemSchema).optional(),
  })
  .strict();

const ConjugationSlide = z
  .object({
    type: z.literal('conjugation'),
    ...SlideBase,
    verb: LangTextSchema,
    meaning: LangTextSchema,
    irregular: z.boolean(),
    rows: z
      .array(
        z
          .object({
            pronoun: LangTextSchema,
            form: LangTextSchema,
            stem: z.string(),
            ending: z.string(),
            stemChange: z.boolean().optional(),
            example: LangTextSchema,
            exampleEn: LangTextSchema.optional(),
          })
          .strict(),
      )
      .length(6),
    pattern: RichTextSchema.optional(),
    check: z.array(ExerciseItemSchema).optional(),
  })
  .strict();

const RuleSlide = z
  .object({
    type: z.literal('rule'),
    ...SlideBase,
    points: z.array(RichTextSchema).min(1),
    examples: z.array(z.object({ de: LangTextSchema, en: LangTextSchema.optional() }).strict()),
    verbMachine: z
      .object({
        verbs: z.array(z.object({ infinitive: LangTextSchema, meaning: LangTextSchema }).strict()),
        endings: z.array(z.object({ pronoun: LangTextSchema, ending: z.string() }).strict()),
      })
      .strict()
      .optional(),
    check: z.array(ExerciseItemSchema).optional(),
  })
  .strict();

const QuestionWordsSlide = z
  .object({
    type: z.literal('question-words'),
    ...SlideBase,
    items: z
      .array(
        z
          .object({
            word: LangTextSchema,
            meaning: LangTextSchema,
            example: LangTextSchema,
            exampleEn: LangTextSchema.optional(),
          })
          .strict(),
      )
      .min(1),
    check: z.array(ExerciseItemSchema).optional(),
  })
  .strict();

const YesNoSlide = z
  .object({
    type: z.literal('yes-no-transformer'),
    ...SlideBase,
    items: z
      .array(z.object({ statement: LangTextSchema, question: LangTextSchema }).strict())
      .min(1),
    answerTip: RichTextSchema,
    check: z.array(ExerciseItemSchema).optional(),
  })
  .strict();

const WordOrderSlide = z
  .object({
    type: z.literal('word-order-visualizer'),
    ...SlideBase,
    rows: z
      .array(z.object({ p1: LangTextSchema, verb: LangTextSchema, rest: LangTextSchema }).strict())
      .min(1),
    check: z.array(ExerciseItemSchema).optional(),
  })
  .strict();

const FormalInformalSlide = z
  .object({
    type: z.literal('formal-informal'),
    ...SlideBase,
    pairs: z.array(z.object({ informal: LangTextSchema, formal: LangTextSchema }).strict()).min(1),
    rules: z.array(RichTextSchema),
    sort: ExerciseItemSchema.optional(),
  })
  .strict();

const NumberGridSlide = z
  .object({
    type: z.literal('number-grid'),
    ...SlideBase,
    items: z
      .array(
        z
          .object({
            value: z.number().int(),
            de: LangTextSchema,
            /** Teaching note for irregular forms (origin: 'added'). */
            irregular: z
              .object({ note: RichTextSchema, ...ProvenanceFields })
              .strict()
              .optional(),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const LetterSchema = z
  .object({
    upper: z.string().min(1),
    lower: z.string().min(1),
    /** Letter name as given in the source, displayed to the learner. */
    name: z.string().min(1),
  })
  .strict();
export type Letter = z.infer<typeof LetterSchema>;

const AlphabetSlide = z
  .object({
    type: z.literal('alphabet-explorer'),
    ...SlideBase,
    letters: z.array(LetterSchema).min(26),
    special: z.array(LetterSchema).min(1),
  })
  .strict();

const SpellingToolSlide = z
  .object({
    type: z.literal('spelling-tool'),
    ...SlideBase,
    question: z.object({ de: LangTextSchema, en: LangTextSchema }).strict(),
    related: z.array(VocabRowSchema).optional(),
    /** Name pre-filled as an example (taken from the lesson). */
    sampleName: z.string().min(1),
  })
  .strict();

const SoundSpotlightSlide = z
  .object({
    type: z.literal('sound-spotlight'),
    ...SlideBase,
    items: z
      .array(
        z
          .object({
            id: z.string(),
            sound: z.string(),
            spelling: z.string(),
            examples: z.array(LangTextSchema).min(1),
            hint: z.string(),
            ...ProvenanceFields,
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const DialogueSlide = z
  .object({
    type: z.literal('dialogue'),
    ...SlideBase,
    register: RegisterSchema,
    speakers: z.array(z.object({ id: z.string(), name: z.string() }).strict()).min(2),
    lines: z
      .array(
        z
          .object({
            speaker: z.string(),
            de: LangTextSchema,
            en: LangTextSchema.optional(),
            ...ProvenanceFields,
          })
          .strict(),
      )
      .min(1),
    glossary: z.array(VocabRowSchema).optional(),
    summaryEn: LangTextSchema.optional(),
  })
  .strict();

const ExerciseSetSlide = z
  .object({
    type: z.literal('exercise-set'),
    ...SlideBase,
    instructions: RichTextSchema,
    items: z.array(ExerciseItemSchema).min(1),
    shuffleItems: z.boolean().optional(),
  })
  .strict();

const RoleplaySlide = z
  .object({
    type: z.literal('roleplay'),
    ...SlideBase,
    register: RegisterSchema,
    setup: RichTextSchema,
    steps: z
      .array(
        z
          .object({
            instruction: z.string(),
            prompts: z.array(LangTextSchema).min(1),
            /** The same step with formal Sie, for the "repeat using formal Sie" variant. */
            formalPrompts: z.array(LangTextSchema).min(1).optional(),
          })
          .strict(),
      )
      .min(1),
    variants: z.array(z.string()).optional(),
    extension: RichTextSchema.optional(),
  })
  .strict();

const StudyTipsSlide = z
  .object({
    type: z.literal('study-tips'),
    ...SlideBase,
    tips: z.array(z.object({ id: z.string(), text: RichTextSchema }).strict()).min(1),
  })
  .strict();

const SelfCheckSlide = z
  .object({
    type: z.literal('self-check'),
    ...SlideBase,
    statements: z
      .array(
        z
          .object({
            id: z.string(),
            text: RichTextSchema,
            outcomeId: z.string(),
            practiseSlideId: z.string().optional(),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const LessonCompleteSlide = z
  .object({
    type: z.literal('lesson-complete'),
    ...SlideBase,
    message: RichTextSchema,
  })
  .strict();

export const SlideSchema = z.discriminatedUnion('type', [
  CoverSlide,
  OutcomesSlide,
  VocabSetSlide,
  PhrasePairsSlide,
  CountryExplorerSlide,
  LanguageChipsSlide,
  PronounExplorerSlide,
  ConjugationSlide,
  RuleSlide,
  QuestionWordsSlide,
  YesNoSlide,
  WordOrderSlide,
  FormalInformalSlide,
  NumberGridSlide,
  AlphabetSlide,
  SpellingToolSlide,
  SoundSpotlightSlide,
  DialogueSlide,
  ExerciseSetSlide,
  RoleplaySlide,
  StudyTipsSlide,
  SelfCheckSlide,
  LessonCompleteSlide,
]);
export type Slide = z.infer<typeof SlideSchema>;
export type SlideType = Slide['type'];
export type SlideOf<T extends SlideType> = Extract<Slide, { type: T }>;

/* ------------------------------------------------------------------ lesson */

export const SectionSchema = z
  .object({ id: z.string().min(1), title: z.string().min(1), icon: IconNameSchema })
  .strict();
export type Section = z.infer<typeof SectionSchema>;

export const OutcomeSchema = z
  .object({ id: z.string().min(1), text: RichTextSchema, icon: IconNameSchema })
  .strict();
export type Outcome = z.infer<typeof OutcomeSchema>;

/**
 * The PPT's closing "Teacher's note and reference" slide, shown to the teacher from the Review
 * slides behind a button (never as a lesson slide). Publisher names are removed (rule 5).
 */
export const TeacherNoteSchema = z
  .object({
    title: z.string().min(1),
    sourceSlide: z.number().int().positive(),
    intro: RichTextSchema,
    areas: z
      .array(
        z.object({ label: z.string().min(1), items: z.array(z.string().min(1)).min(1) }).strict(),
      )
      .min(1),
    notes: z.array(RichTextSchema),
    ...ProvenanceFields,
  })
  .strict();
export type TeacherNote = z.infer<typeof TeacherNoteSchema>;

export const LessonSchema = z
  .object({
    id: z.string().regex(/^(a1|a2|b1|b2)-l(0[1-9]|1[0-2])$/),
    title: LangTextSchema,
    subtitle: LangTextSchema,
    sections: z.array(SectionSchema).min(1),
    slides: z.array(SlideSchema).min(2),
    outcomes: z.array(OutcomeSchema).min(1),
    vocabulary: z.array(VocabRowSchema),
    teacherNote: TeacherNoteSchema.optional(),
  })
  .strict()
  .superRefine((lesson, ctx) => {
    const sectionIds = new Set(lesson.sections.map((s) => s.id));
    const slideIds = new Set<string>();
    lesson.slides.forEach((slide, i) => {
      if (!sectionIds.has(slide.sectionId)) {
        ctx.addIssue({
          code: 'custom',
          path: ['slides', i, 'sectionId'],
          message: `Slide "${slide.id}" references missing section "${slide.sectionId}"`,
        });
      }
      if (slideIds.has(slide.id)) {
        ctx.addIssue({
          code: 'custom',
          path: ['slides', i, 'id'],
          message: `Duplicate slide id "${slide.id}"`,
        });
      }
      slideIds.add(slide.id);
    });
    for (const s of lesson.sections) {
      if (!lesson.slides.some((sl) => sl.sectionId === s.id)) {
        ctx.addIssue({
          code: 'custom',
          path: ['sections'],
          message: `Section "${s.id}" has no slides`,
        });
      }
    }
    const last = lesson.slides[lesson.slides.length - 1];
    if (last?.type !== 'lesson-complete') {
      ctx.addIssue({
        code: 'custom',
        path: ['slides'],
        message: 'The last slide must be of type "lesson-complete"',
      });
    }
  });
export type Lesson = z.infer<typeof LessonSchema>;

/* ---------------------------------------------------------------- registry */

export type LevelId = 'a1' | 'a2' | 'b1' | 'b2';
export type LessonStatus = 'available' | 'coming-soon';

export interface LessonMeta {
  id: string;
  levelId: LevelId;
  number: number;
  /** null for placeholders; the UI shows "Lesson N". */
  title: string | null;
  subtitle?: string;
  status: LessonStatus;
  estimatedMinutes?: number;
  load?: () => Promise<{ default: Lesson }>;
}

export interface LevelMeta {
  id: LevelId;
  code: 'A1' | 'A2' | 'B1' | 'B2';
  name: string;
  description: string;
  lessons: LessonMeta[];
}

import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import type { Lesson, Slide, SlideType } from '../../content/schema/index.ts';
import { PendingSlide } from '../slides/PendingSlide.tsx';

export interface SlideProps<S extends Slide = Slide> {
  slide: S;
  lesson: Lesson;
  onNext: () => void;
  /** Jump to another slide of the lesson by id (used by "practise again" links). */
  goTo?: (slideId: string) => void;
}

// One lazily loaded component per slide type. Types without a renderer yet fall back to
// PendingSlide, so content written ahead of the UI never crashes the player.
type AnySlideComponent = LazyExoticComponent<ComponentType<SlideProps<never>>>;
const RENDERERS: Partial<Record<SlideType, AnySlideComponent>> = {
  cover: lazy(() => import('../slides/CoverSlide.tsx')),
  outcomes: lazy(() => import('../slides/OutcomesSlide.tsx')),
  'vocab-set': lazy(() => import('../slides/VocabSetSlide.tsx')),
  'phrase-pairs': lazy(() => import('../slides/PhrasePairsSlide.tsx')),
  'country-explorer': lazy(() => import('../slides/CountryExplorerSlide.tsx')),
  'language-chips': lazy(() => import('../slides/LanguageChipsSlide.tsx')),
  'number-grid': lazy(() => import('../numbers/NumberGridSlide.tsx')),
  'alphabet-explorer': lazy(() => import('../alphabet/AlphabetSlide.tsx')),
  'spelling-tool': lazy(() => import('../alphabet/SpellingToolSlide.tsx')),
  'pronoun-explorer': lazy(() => import('../grammar/PronounExplorerSlide.tsx')),
  conjugation: lazy(() => import('../grammar/ConjugationSlide.tsx')),
  rule: lazy(() => import('../grammar/RuleSlide.tsx')),
  'question-words': lazy(() => import('../grammar/QuestionWordsSlide.tsx')),
  'yes-no-transformer': lazy(() => import('../grammar/YesNoSlide.tsx')),
  'word-order-visualizer': lazy(() => import('../grammar/WordOrderSlide.tsx')),
  'formal-informal': lazy(() => import('../grammar/FormalInformalSlide.tsx')),
  dialogue: lazy(() => import('../dialogue/DialogueSlide.tsx')),
  'exercise-set': lazy(() => import('../exercises/ExerciseSetSlide.tsx')),
  roleplay: lazy(() => import('../speaking/RoleplaySlide.tsx')),
  'study-tips': lazy(() => import('../review/StudyTipsSlide.tsx')),
  'self-check': lazy(() => import('../review/SelfCheckSlide.tsx')),
  'lesson-complete': lazy(() => import('../slides/LessonCompleteSlide.tsx')),
};

export function hasRenderer(type: SlideType): boolean {
  return type in RENDERERS;
}

export function SlideRenderer({ slide, lesson, onNext, goTo }: SlideProps) {
  const C = RENDERERS[slide.type] as ComponentType<SlideProps> | undefined;
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-64 items-center justify-center"
          role="status"
          aria-label="Loading slide"
        >
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-line border-t-primary" />
        </div>
      }
    >
      {C ? (
        <C slide={slide} lesson={lesson} onNext={onNext} {...(goTo ? { goTo } : {})} />
      ) : (
        <PendingSlide slide={slide} />
      )}
    </Suspense>
  );
}

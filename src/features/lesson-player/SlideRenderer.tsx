import { lazy, Suspense, type ComponentType } from 'react';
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
// Each renderer can be preloaded: the player loads them all in the background when a lesson
// opens, so moving to a new slide type never waits for the network.
type AnySlideComponent = ComponentType<SlideProps<never>>;
type Loader = () => Promise<{ default: AnySlideComponent }>;
interface Renderer {
  Component: AnySlideComponent;
  preload: () => Promise<unknown>;
}

function preloadable(load: Loader): Renderer {
  let loaded: AnySlideComponent | undefined;
  const preload = () =>
    load().then((m) => {
      loaded = m.default;
      return m;
    });
  const Lazy = lazy(preload);
  function Component(props: SlideProps<never>) {
    const Ready = loaded;
    return Ready ? <Ready {...props} /> : <Lazy {...props} />;
  }
  return { Component, preload };
}

const RENDERERS: Partial<Record<SlideType, Renderer>> = {
  cover: preloadable(() => import('../slides/CoverSlide.tsx')),
  outcomes: preloadable(() => import('../slides/OutcomesSlide.tsx')),
  'vocab-set': preloadable(() => import('../slides/VocabSetSlide.tsx')),
  'phrase-pairs': preloadable(() => import('../slides/PhrasePairsSlide.tsx')),
  'country-explorer': preloadable(() => import('../slides/CountryExplorerSlide.tsx')),
  'language-chips': preloadable(() => import('../slides/LanguageChipsSlide.tsx')),
  'number-grid': preloadable(() => import('../numbers/NumberGridSlide.tsx')),
  'alphabet-explorer': preloadable(() => import('../alphabet/AlphabetSlide.tsx')),
  'spelling-tool': preloadable(() => import('../alphabet/SpellingToolSlide.tsx')),
  'pronoun-explorer': preloadable(() => import('../grammar/PronounExplorerSlide.tsx')),
  conjugation: preloadable(() => import('../grammar/ConjugationSlide.tsx')),
  rule: preloadable(() => import('../grammar/RuleSlide.tsx')),
  'question-words': preloadable(() => import('../grammar/QuestionWordsSlide.tsx')),
  'yes-no-transformer': preloadable(() => import('../grammar/YesNoSlide.tsx')),
  'word-order-visualizer': preloadable(() => import('../grammar/WordOrderSlide.tsx')),
  'formal-informal': preloadable(() => import('../grammar/FormalInformalSlide.tsx')),
  dialogue: preloadable(() => import('../dialogue/DialogueSlide.tsx')),
  'exercise-set': preloadable(() => import('../exercises/ExerciseSetSlide.tsx')),
  roleplay: preloadable(() => import('../speaking/RoleplaySlide.tsx')),
  'study-tips': preloadable(() => import('../review/StudyTipsSlide.tsx')),
  'self-check': preloadable(() => import('../review/SelfCheckSlide.tsx')),
  'lesson-complete': preloadable(() => import('../slides/LessonCompleteSlide.tsx')),
};

/** Load every slide renderer in the background (failures are retried on demand). */
export function preloadSlideRenderers(): void {
  for (const r of Object.values(RENDERERS)) void r.preload().catch(() => undefined);
}

export function hasRenderer(type: SlideType): boolean {
  return type in RENDERERS;
}

export function SlideRenderer({ slide, lesson, onNext, goTo }: SlideProps) {
  const C = RENDERERS[slide.type]?.Component as ComponentType<SlideProps> | undefined;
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

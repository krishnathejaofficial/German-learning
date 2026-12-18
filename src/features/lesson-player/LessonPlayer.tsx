import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CircleCheck } from 'lucide-react';
import type { Lesson, LessonMeta } from '../../content/schema/index.ts';
import { getLevel } from '../../content/registry.ts';
import { useProgress } from '../../store/progress.ts';
import { stopSpeech } from '../../services/speech/player.ts';
import { Button } from '../../components/ui/Button.tsx';
import { Icon } from '../../components/ui/Icon.tsx';
import { PrimaryAudioProvider, usePrimaryAudioHandle } from './primaryAudio.tsx';
import { SlideRenderer } from './SlideRenderer.tsx';
import { useSwipe } from './useSwipe.ts';

export function LessonPlayer(props: {
  meta: LessonMeta;
  lesson: Lesson;
  startFromBeginning?: boolean;
}) {
  return (
    <PrimaryAudioProvider>
      <Player {...props} />
    </PrimaryAudioProvider>
  );
}

function isTypingTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName);
}

function isInteractive(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  return Boolean(
    el.closest(
      'button, a, input, textarea, select, [role="button"], [role="tab"], [contenteditable="true"]',
    ),
  );
}

function Player({
  meta,
  lesson,
  startFromBeginning,
}: {
  meta: LessonMeta;
  lesson: Lesson;
  startFromBeginning?: boolean;
}) {
  const navigate = useNavigate();
  const level = getLevel(meta.levelId)!;
  const total = lesson.slides.length;
  const saved = useProgress.getState().lessons[lesson.id];
  const [index, setIndex] = useState(() =>
    startFromBeginning ? 0 : Math.min(Math.max(saved?.lastSlide ?? 0, 0), total - 1),
  );
  const [direction, setDirection] = useState(1);
  const openLesson = useProgress((s) => s.openLesson);
  const visitSlide = useProgress((s) => s.visitSlide);
  const addTime = useProgress((s) => s.addTime);
  const completeLesson = useProgress((s) => s.completeLesson);
  const primary = usePrimaryAudioHandle();
  const slide = lesson.slides[index]!;
  const isLast = index === total - 1;

  useEffect(() => {
    openLesson(meta.levelId, lesson.id, total);
  }, [openLesson, meta.levelId, lesson.id, total]);

  useEffect(() => {
    visitSlide(lesson.id, index, lesson.slides[index]!.id);
  }, [visitSlide, lesson, index]);

  // Time on lesson, counted only while the page is visible.
  useEffect(() => {
    let last = Date.now();
    const flush = () => {
      const now = Date.now();
      if (document.visibilityState === 'visible') addTime(lesson.id, Math.min(now - last, 60_000));
      last = now;
    };
    const t = setInterval(flush, 15_000);
    const onVis = () => {
      if (document.visibilityState === 'visible') last = Date.now();
      else flush();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      flush();
      clearInterval(t);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [addTime, lesson.id]);

  // Stop audio when leaving a slide or the lesson.
  useEffect(() => () => stopSpeech(), [index]);

  const go = useCallback(
    (to: number) => {
      if (to < 0 || to >= total || to === index) return;
      setDirection(to > index ? 1 : -1);
      setIndex(to);
      document.getElementById('lesson-top')?.scrollIntoView({ block: 'start' });
    },
    [index, total],
  );

  const complete = useCallback(() => {
    completeLesson(lesson.id);
    navigate(`/level/${meta.levelId}/lesson/${lesson.id}/complete`);
  }, [completeLesson, lesson.id, meta.levelId, navigate]);

  const next = useCallback(
    () => (isLast ? complete() : go(index + 1)),
    [isLast, complete, go, index],
  );
  const back = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isTypingTarget(e.target))
        return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      if (e.key === 'ArrowRight' && !isLast) {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        back();
      } else if (e.key === ' ' && !isInteractive(e.target)) {
        const h = primary?.get();
        if (h) {
          e.preventDefault();
          h();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, back, index, isLast, primary]);

  const swipe = useSwipe({ onLeft: () => !isLast && go(index + 1), onRight: back });

  const sections = useMemo(
    () =>
      lesson.sections.map((s) => ({
        ...s,
        first: lesson.slides.findIndex((sl) => sl.sectionId === s.id),
      })),
    [lesson],
  );
  const currentSectionIdx = sections.findIndex((s) => s.id === slide.sectionId);

  const stepper = useRef<HTMLDivElement>(null);
  useEffect(() => {
    stepper.current
      ?.querySelector<HTMLElement>('[aria-selected="true"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [currentSectionIdx]);

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col">
      <div id="lesson-top" className="scroll-mt-16 border-b border-line bg-bg/80 px-3 pt-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
          {level.code} · Lektion {meta.number}
        </p>
        <h1 className="mt-0.5 text-2xl font-semibold sm:text-3xl" lang="de">
          {lesson.title.text}
        </h1>
        <div
          ref={stepper}
          role="tablist"
          aria-label="Lesson sections"
          className="no-scrollbar -mx-1 mt-3 flex gap-1.5 overflow-x-auto px-1 pb-3"
          data-no-swipe
        >
          {sections.map((s, i) => {
            const active = i === currentSectionIdx;
            const done = i < currentSectionIdx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="slide-panel"
                onClick={() => go(s.first)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm font-bold transition-colors ${
                  active
                    ? 'border-primary bg-primary text-on-primary'
                    : done
                      ? 'border-line bg-surface text-fg'
                      : 'border-line bg-transparent text-muted hover:text-fg'
                }`}
              >
                {done ? (
                  <CircleCheck className="h-4 w-4 text-success" aria-hidden="true" />
                ) : (
                  <Icon name={s.icon} className="h-4 w-4" />
                )}
                {s.title}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="slide-panel"
        role="tabpanel"
        aria-label={slide.title ?? lesson.title.text}
        className="relative flex-1 overflow-x-hidden px-3 py-5 sm:px-6 sm:py-8"
        {...swipe}
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 48 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -48 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-4xl"
            data-testid="slide"
            data-slide-id={slide.id}
          >
            <SlideRenderer slide={slide} lesson={lesson} onNext={next} />
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {total}: {slide.title ?? lesson.title.text}
      </p>

      <nav
        aria-label="Slide navigation"
        className="sticky bottom-0 z-30 border-t border-line bg-[var(--header-bg)] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:px-6"
      >
        <div className="mx-auto flex max-w-4xl items-center gap-3">
          <Button
            variant="secondary"
            onClick={back}
            disabled={index === 0}
            aria-label="Previous slide"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
            <div className="flex w-full gap-1" aria-hidden="true">
              {lesson.slides.map((s, i) => (
                <span
                  key={s.id}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    i < index ? 'bg-primary' : i === index ? 'bg-accent' : 'bg-line'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-bold text-muted" data-testid="slide-counter">
              {index + 1} of {total}
            </span>
          </div>
          {isLast ? (
            <Button
              onClick={complete}
              data-testid="mark-complete"
              aria-label="Mark lesson as completed"
            >
              <CircleCheck className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline">Mark lesson as completed</span>
              <span className="sm:hidden">Complete</span>
            </Button>
          ) : (
            <Button onClick={next} aria-label="Next slide" data-testid="next-slide">
              <span className="hidden sm:inline">Next</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          )}
        </div>
      </nav>
    </div>
  );
}

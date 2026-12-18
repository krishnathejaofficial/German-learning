import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { CircleCheck, Clock, Lock, PlayCircle } from 'lucide-react';
import type { LevelMeta } from '../../content/schema/index.ts';
import { courseConfig, lessonDisplayTitle, lessonPath } from '../../content/registry.ts';
import { useProgress } from '../../store/progress.ts';
import {
  lessonRows,
  levelFraction,
  type LessonRowState,
} from '../../features/course/lessonState.ts';
import { ProgressBar, ProgressRing } from '../../components/ui/ProgressRing.tsx';

const STATE_LABEL: Record<LessonRowState, string> = {
  completed: 'Completed',
  current: 'Current',
  available: 'Available',
  'coming-soon': 'Coming soon',
  locked: 'Locked',
};

/** The 12-lesson list shown in the sidebar (desktop) and the drawer (mobile). */
export function LessonList({
  level,
  openLessonId,
  onNavigate,
}: {
  level: LevelMeta;
  openLessonId?: string | undefined;
  onNavigate?: () => void;
}) {
  const progress = useProgress();
  const rows = lessonRows(level, progress, openLessonId, courseConfig.unlockMode);
  const currentRef = useRef<HTMLAnchorElement>(null);
  const fraction = levelFraction(level, progress);
  const done = rows.filter((r) => r.completed).length;

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'nearest' });
  }, [openLessonId]);

  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex items-center gap-3 rounded-xl px-2 py-2">
        <ProgressRing value={fraction} label={`${level.code} progress`} size={44} showText />
        <div>
          <p className="font-serif text-lg font-semibold text-heading">
            {level.code} {level.name}
          </p>
          <p className="text-sm text-muted">
            {done} of {level.lessons.length} lessons completed
          </p>
        </div>
      </div>
      <div className="gold-rule" aria-hidden="true" />
      <ol className="flex flex-col gap-1" aria-label={`${level.code} lessons`}>
        {rows.map(({ meta, state, progress: frac }) => {
          const isCurrent = state === 'current';
          const isOpen = meta.id === openLessonId;
          const highlighted = isCurrent || isOpen;
          const dimmed = state === 'coming-soon' || state === 'locked';
          const body = (
            <>
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                  state === 'completed'
                    ? 'bg-success-soft text-success'
                    : isCurrent
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-2 text-muted'
                }`}
                aria-hidden="true"
              >
                {meta.number}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span
                    className={`truncate font-bold ${dimmed ? 'text-muted' : 'text-fg'}`}
                    lang={meta.title ? 'de' : 'en'}
                  >
                    {lessonDisplayTitle(meta)}
                  </span>
                </span>
                <span className="mt-1 flex items-center gap-2">
                  {meta.status === 'available' ? (
                    <ProgressBar
                      value={frac}
                      label={`Lesson ${meta.number} progress`}
                      className="flex-1"
                    />
                  ) : (
                    <span className="text-xs text-muted">Being prepared</span>
                  )}
                </span>
              </span>
              <span className="shrink-0" aria-hidden="true">
                {state === 'completed' && <CircleCheck className="h-5 w-5 text-success" />}
                {state === 'current' && <PlayCircle className="h-5 w-5 text-primary" />}
                {state === 'coming-soon' && <Clock className="h-5 w-5 text-muted" />}
                {state === 'locked' && <Lock className="h-5 w-5 text-muted" />}
              </span>
              <span className="sr-only">, {STATE_LABEL[state]}</span>
            </>
          );
          const cls = `relative flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors ${
            highlighted
              ? 'bg-primary-soft shadow-[inset_3px_0_0_var(--accent)]'
              : 'hover:bg-surface-2'
          } ${dimmed ? 'opacity-80' : ''}`;
          return (
            <li key={meta.id} data-state={state} data-testid="lesson-row">
              {state === 'locked' ? (
                <span className={`${cls} cursor-not-allowed`} aria-disabled="true">
                  {body}
                </span>
              ) : (
                <Link
                  ref={highlighted ? currentRef : undefined}
                  to={lessonPath(meta)}
                  onClick={onNavigate}
                  aria-current={isOpen ? 'page' : isCurrent ? 'step' : undefined}
                  className={cls}
                >
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

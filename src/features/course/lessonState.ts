import type { LessonMeta, LevelMeta } from '../../content/schema/index.ts';
import type { ProgressData } from '../../store/progress.ts';
import { lessonFraction } from '../../store/progress.ts';

export type LessonRowState = 'completed' | 'current' | 'available' | 'coming-soon' | 'locked';

export interface LessonRow {
  meta: LessonMeta;
  state: LessonRowState;
  /** Completion fraction 0..1 for the thin progress bar. */
  progress: number;
  completed: boolean;
}

/** The lesson the learner should see as "current" in a level when no lesson is open. */
export function suggestedLessonId(level: LevelMeta, progress: ProgressData): string | undefined {
  const last = progress.lastLesson;
  if (last && last.levelId === level.id) {
    const lastMeta = level.lessons.find((l) => l.id === last.lessonId);
    if (lastMeta && !progress.lessons[lastMeta.id]?.completedAt) return lastMeta.id;
  }
  const next = level.lessons.find(
    (l) => l.status === 'available' && !progress.lessons[l.id]?.completedAt,
  );
  return next?.id ?? level.lessons.find((l) => l.status === 'available')?.id;
}

export function lessonRows(
  level: LevelMeta,
  progress: ProgressData,
  openLessonId: string | undefined,
  unlockMode: 'free' | 'sequential',
): LessonRow[] {
  const currentId = openLessonId ?? suggestedLessonId(level, progress);
  return level.lessons.map((meta, i) => {
    const p = progress.lessons[meta.id];
    const completed = Boolean(p?.completedAt);
    const prev = level.lessons[i - 1];
    const prevDone = !prev || Boolean(progress.lessons[prev.id]?.completedAt);
    let state: LessonRowState;
    if (completed) state = 'completed';
    else if (meta.id === currentId) state = 'current';
    else if (meta.status === 'coming-soon') state = 'coming-soon';
    else if (unlockMode === 'sequential' && !prevDone) state = 'locked';
    else state = 'available';
    return { meta, state, progress: lessonFraction(p), completed };
  });
}

export function levelFraction(level: LevelMeta, progress: ProgressData): number {
  const done = level.lessons.filter((l) => progress.lessons[l.id]?.completedAt).length;
  return done / level.lessons.length;
}

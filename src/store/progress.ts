import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { repository } from './repository.ts';

export interface LessonProgress {
  /** Index of the last slide shown, used to resume. */
  lastSlide: number;
  /** Ids of slides the learner has seen. */
  visited: string[];
  /** Total slides in the lesson when last opened (for sidebar progress bars). */
  slideCount: number;
  timeSpentMs: number;
  completedAt: string | null;
  /** Best results of small checks on slides, keyed by item id: true = correct. */
  checks: Record<string, boolean>;
  /** Learner ticks on checklists (study tips, self-check), keyed by item id. */
  ticks: Record<string, boolean>;
}

export interface ProgressData {
  lessons: Record<string, LessonProgress>;
  lastLesson: { levelId: string; lessonId: string } | null;
  xp: number;
  streak: { count: number; lastDay: string | null };
}

interface ProgressActions {
  openLesson: (levelId: string, lessonId: string, slideCount: number) => void;
  visitSlide: (lessonId: string, index: number, slideId: string) => void;
  addTime: (lessonId: string, ms: number) => void;
  recordCheck: (lessonId: string, itemId: string, correct: boolean) => void;
  setTick: (lessonId: string, itemId: string, value: boolean) => void;
  completeLesson: (lessonId: string) => void;
  resetLesson: (lessonId: string) => void;
  resetAll: () => void;
}

export type ProgressState = ProgressData & ProgressActions;

export const PROGRESS_KEY = 'aa-german-progress';
export const PROGRESS_VERSION = 2;

export const emptyProgress = (): ProgressData => ({
  lessons: {},
  lastLesson: null,
  xp: 0,
  streak: { count: 0, lastDay: null },
});

export const emptyLesson = (): LessonProgress => ({
  lastSlide: 0,
  visited: [],
  slideCount: 0,
  timeSpentMs: 0,
  completedAt: null,
  checks: {},
  ticks: {},
});

const today = () => new Date().toISOString().slice(0, 10);

function bumpStreak(streak: ProgressData['streak']): ProgressData['streak'] {
  const d = today();
  if (streak.lastDay === d) return streak;
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  return { count: streak.lastDay === yesterday ? streak.count + 1 : 1, lastDay: d };
}

/**
 * Migrations from older persisted versions. Version 0 = unversioned prototype data;
 * version 2 added `ticks`. Every lesson record is filled up with the current defaults.
 */
export function migrateProgress(persisted: unknown, version: number): ProgressData {
  const base = emptyProgress();
  if (!persisted || typeof persisted !== 'object') return base;
  const p = persisted as Partial<ProgressData>;
  if (version < PROGRESS_VERSION) {
    const lessons: Record<string, LessonProgress> = {};
    for (const [id, l] of Object.entries(p.lessons ?? {})) {
      lessons[id] = { ...emptyLesson(), ...(l as Partial<LessonProgress>) };
    }
    return { ...base, ...p, lessons };
  }
  return { ...base, ...p };
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => {
      const patchLesson = (
        state: ProgressData,
        lessonId: string,
        fn: (l: LessonProgress) => Partial<LessonProgress>,
      ) => {
        const current = state.lessons[lessonId] ?? emptyLesson();
        return { lessons: { ...state.lessons, [lessonId]: { ...current, ...fn(current) } } };
      };
      return {
        ...emptyProgress(),
        openLesson: (levelId, lessonId, slideCount) =>
          set((s) => ({
            ...patchLesson(s, lessonId, () => ({ slideCount })),
            lastLesson: { levelId, lessonId },
            streak: bumpStreak(s.streak),
          })),
        visitSlide: (lessonId, index, slideId) =>
          set((s) =>
            patchLesson(s, lessonId, (l) => ({
              lastSlide: index,
              visited: l.visited.includes(slideId) ? l.visited : [...l.visited, slideId],
            })),
          ),
        addTime: (lessonId, ms) =>
          set((s) => patchLesson(s, lessonId, (l) => ({ timeSpentMs: l.timeSpentMs + ms }))),
        recordCheck: (lessonId, itemId, correct) =>
          set((s) => {
            const before = s.lessons[lessonId]?.checks[itemId];
            return {
              ...patchLesson(s, lessonId, (l) => ({
                checks: { ...l.checks, [itemId]: before === true || correct },
              })),
              xp: s.xp + (correct && before !== true ? 5 : 0),
            };
          }),
        setTick: (lessonId, itemId, value) =>
          set((s) => patchLesson(s, lessonId, (l) => ({ ticks: { ...l.ticks, [itemId]: value } }))),
        completeLesson: (lessonId) =>
          set((s) => {
            const wasDone = Boolean(s.lessons[lessonId]?.completedAt);
            return {
              ...patchLesson(s, lessonId, (l) => ({
                completedAt: l.completedAt ?? new Date().toISOString(),
              })),
              xp: s.xp + (wasDone ? 0 : 50),
            };
          }),
        resetLesson: (lessonId) =>
          set((s) => ({ lessons: { ...s.lessons, [lessonId]: emptyLesson() } })),
        resetAll: () => set(emptyProgress()),
      };
    },
    {
      name: PROGRESS_KEY,
      version: PROGRESS_VERSION,
      storage: createJSONStorage(() => repository),
      migrate: (persisted, version) => migrateProgress(persisted, version),
      partialize: (s): ProgressData => ({
        lessons: s.lessons,
        lastLesson: s.lastLesson,
        xp: s.xp,
        streak: s.streak,
      }),
    },
  ),
);

/** Fraction of slides seen in a lesson (1 when completed). */
export function lessonFraction(p: LessonProgress | undefined): number {
  if (!p) return 0;
  if (p.completedAt) return 1;
  if (!p.slideCount) return 0;
  return Math.min(1, p.visited.length / p.slideCount);
}

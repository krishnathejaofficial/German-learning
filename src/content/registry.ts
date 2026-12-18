/**
 * Course registry: all levels and all lessons, available or not.
 * Adding a lesson = add its content file and change its entry here to
 * `status: 'available'` with a `load` function. No component changes are needed.
 */
import type { LessonMeta, LevelId, LevelMeta } from './schema/index.ts';

export const LESSONS_PER_LEVEL = 12;

/** 'free': every lesson can be opened. 'sequential': a lesson unlocks after the previous one. */
export const courseConfig = {
  unlockMode: 'free' as 'free' | 'sequential',
};

type LessonOverride = Partial<Omit<LessonMeta, 'id' | 'levelId' | 'number'>>;

function buildLevel(
  id: LevelId,
  name: string,
  description: string,
  overrides: Partial<Record<number, LessonOverride>> = {},
): LevelMeta {
  return {
    id,
    code: id.toUpperCase() as LevelMeta['code'],
    name,
    description,
    lessons: Array.from({ length: LESSONS_PER_LEVEL }, (_, i) => {
      const number = i + 1;
      return {
        id: `${id}-l${String(number).padStart(2, '0')}`,
        levelId: id,
        number,
        title: null,
        status: 'coming-soon',
        ...overrides[number],
      } satisfies LessonMeta;
    }),
  };
}

export const levels: LevelMeta[] = [
  buildLevel('a1', 'Beginner', 'Greet people, introduce yourself and handle everyday basics.', {
    1: {
      title: 'Guten Tag!',
      subtitle: 'Hello! / Good day!',
      status: 'available',
      estimatedMinutes: 45,
      load: () => import('./a1/lesson-01.ts'),
    },
  }),
  buildLevel('a2', 'Elementary', 'Talk about routines, past events and plans in simple sentences.'),
  buildLevel('b1', 'Intermediate', 'Handle most travel and work situations and give opinions.'),
  buildLevel(
    'b2',
    'Upper-Intermediate',
    'Discuss complex topics fluently and understand detailed texts.',
  ),
];

export function getLevel(levelId: string | undefined): LevelMeta | undefined {
  return levels.find((l) => l.id === levelId);
}

export function getLessonMeta(lessonId: string | undefined): LessonMeta | undefined {
  for (const level of levels) {
    const found = level.lessons.find((l) => l.id === lessonId);
    if (found) return found;
  }
  return undefined;
}

/** The lesson after this one: next in the level, or lesson 1 of the next level. */
export function getNextLessonMeta(lessonId: string): LessonMeta | undefined {
  const all = levels.flatMap((l) => l.lessons);
  const i = all.findIndex((l) => l.id === lessonId);
  return i >= 0 ? all[i + 1] : undefined;
}

export function getPreviousLessonMeta(lessonId: string): LessonMeta | undefined {
  const all = levels.flatMap((l) => l.lessons);
  const i = all.findIndex((l) => l.id === lessonId);
  return i > 0 ? all[i - 1] : undefined;
}

export function lessonDisplayTitle(meta: LessonMeta): string {
  return meta.title ?? `Lesson ${meta.number}`;
}

export function lessonPath(meta: Pick<LessonMeta, 'levelId' | 'id'>): string {
  return `/level/${meta.levelId}/lesson/${meta.id}`;
}

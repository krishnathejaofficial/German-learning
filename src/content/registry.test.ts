import { describe, expect, it } from 'vitest';
import {
  getLessonMeta,
  getNextLessonMeta,
  getPreviousLessonMeta,
  lessonDisplayTitle,
  levels,
} from './registry.ts';
import { LessonSchema } from './schema/index.ts';

describe('registry', () => {
  it('has four levels with exactly 12 lessons each', () => {
    expect(levels.map((l) => l.code)).toEqual(['A1', 'A2', 'B1', 'B2']);
    for (const level of levels) {
      expect(level.lessons).toHaveLength(12);
      expect(level.lessons.map((l) => l.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    }
  });

  it('marks only A1 lesson 1 as available for now', () => {
    const available = levels.flatMap((l) => l.lessons).filter((l) => l.status === 'available');
    expect(available.map((l) => l.id)).toEqual(['a1-l01']);
  });

  it('every available lesson passes schema validation', async () => {
    for (const meta of levels.flatMap((l) => l.lessons)) {
      if (meta.status !== 'available') continue;
      const lesson = (await meta.load!()).default;
      const result = LessonSchema.safeParse(lesson);
      expect(result.success, JSON.stringify(result.error?.issues)).toBe(true);
      expect(lesson.id).toBe(meta.id);
    }
  });

  it('shows "Lesson N" for placeholders', () => {
    expect(lessonDisplayTitle(getLessonMeta('a2-l07')!)).toBe('Lesson 7');
    expect(lessonDisplayTitle(getLessonMeta('a1-l01')!)).toBe('Guten Tag!');
  });

  it('links lessons across level boundaries', () => {
    expect(getNextLessonMeta('a1-l01')?.id).toBe('a1-l02');
    expect(getNextLessonMeta('a1-l12')?.id).toBe('a2-l01');
    expect(getNextLessonMeta('b2-l12')).toBeUndefined();
    expect(getPreviousLessonMeta('a1-l01')).toBeUndefined();
    expect(getPreviousLessonMeta('a2-l01')?.id).toBe('a1-l12');
  });
});

describe('lesson template', () => {
  it('is itself a valid lesson, so copying it is a safe start', async () => {
    const template = (await import('./_template/lesson-template.ts')).default;
    expect(LessonSchema.safeParse(template).success).toBe(true);
  });
});

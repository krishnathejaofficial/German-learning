import { beforeEach, describe, expect, it } from 'vitest';
import { emptyProgress, lessonFraction, migrateProgress, useProgress } from './progress.ts';

describe('progress store', () => {
  beforeEach(() => useProgress.setState(emptyProgress()));

  it('remembers the last slide and visited slides', () => {
    const s = useProgress.getState();
    s.openLesson('a1', 'a1-l01', 10);
    s.visitSlide('a1-l01', 0, 'cover');
    s.visitSlide('a1-l01', 3, 'farewells');
    s.visitSlide('a1-l01', 3, 'farewells');
    const p = useProgress.getState().lessons['a1-l01']!;
    expect(p.lastSlide).toBe(3);
    expect(p.visited).toEqual(['cover', 'farewells']);
    expect(lessonFraction(p)).toBeCloseTo(0.2);
    expect(useProgress.getState().lastLesson).toEqual({ levelId: 'a1', lessonId: 'a1-l01' });
  });

  it('completes a lesson once and awards XP once', () => {
    const s = useProgress.getState();
    s.completeLesson('a1-l01');
    const first = useProgress.getState().lessons['a1-l01']!.completedAt;
    s.completeLesson('a1-l01');
    expect(useProgress.getState().lessons['a1-l01']!.completedAt).toBe(first);
    expect(useProgress.getState().xp).toBe(50);
    expect(lessonFraction(useProgress.getState().lessons['a1-l01'])).toBe(1);
  });

  it('keeps the best result of a check', () => {
    const s = useProgress.getState();
    s.recordCheck('a1-l01', 'q1', true);
    s.recordCheck('a1-l01', 'q1', false);
    expect(useProgress.getState().lessons['a1-l01']!.checks.q1).toBe(true);
    expect(useProgress.getState().xp).toBe(5);
  });

  it('tracks time', () => {
    useProgress.getState().addTime('a1-l01', 1500);
    useProgress.getState().addTime('a1-l01', 500);
    expect(useProgress.getState().lessons['a1-l01']!.timeSpentMs).toBe(2000);
  });

  it('migrates unversioned data by filling missing fields', () => {
    const migrated = migrateProgress({ lessons: { 'a1-l01': { lastSlide: 4 } } }, 0);
    expect(migrated.lessons['a1-l01']).toMatchObject({
      lastSlide: 4,
      visited: [],
      completedAt: null,
      checks: {},
    });
    expect(migrated.streak).toEqual({ count: 0, lastDay: null });
    expect(migrateProgress(null, 0)).toEqual(emptyProgress());
  });

  it('adds checklist ticks when migrating version 1 data', () => {
    const v1 = { lessons: { 'a1-l01': { lastSlide: 2, visited: ['cover'], checks: { x: true } } } };
    const migrated = migrateProgress(v1, 1);
    expect(migrated.lessons['a1-l01']).toMatchObject({
      lastSlide: 2,
      checks: { x: true },
      ticks: {},
    });
  });

  it('stores and clears checklist ticks', () => {
    useProgress.getState().setTick('a1-l01', 'tip-1', true);
    expect(useProgress.getState().lessons['a1-l01']!.ticks).toEqual({ 'tip-1': true });
    useProgress.getState().setTick('a1-l01', 'tip-1', false);
    expect(useProgress.getState().lessons['a1-l01']!.ticks).toEqual({ 'tip-1': false });
  });
});

import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { LessonList } from './LessonList.tsx';
import { getLevel } from '../../content/registry.ts';
import { emptyProgress, useProgress } from '../../store/progress.ts';
import { lessonRows } from '../../features/course/lessonState.ts';

const a1 = getLevel('a1')!;

function renderList(openLessonId?: string) {
  const router = createMemoryRouter([
    { path: '*', element: <LessonList level={a1} openLessonId={openLessonId} /> },
  ]);
  return render(<RouterProvider router={router} />);
}

describe('LessonList', () => {
  beforeEach(() => {
    useProgress.setState(emptyProgress());
    Element.prototype.scrollIntoView = () => {};
  });

  it('renders all 12 lessons with their states', () => {
    renderList();
    const rows = screen.getAllByTestId('lesson-row');
    expect(rows).toHaveLength(12);
    expect(rows[0]).toHaveAttribute('data-state', 'current');
    expect(within(rows[0]!).getByText('Guten Tag!')).toBeInTheDocument();
    expect(rows[1]).toHaveAttribute('data-state', 'coming-soon');
    expect(within(rows[6]!).getByText('Lesson 7')).toBeInTheDocument();
  });

  it('marks completed lessons and the open lesson', () => {
    useProgress.getState().completeLesson('a1-l01');
    renderList('a1-l03');
    const rows = screen.getAllByTestId('lesson-row');
    expect(rows[0]).toHaveAttribute('data-state', 'completed');
    expect(rows[2]).toHaveAttribute('data-state', 'current');
    expect(within(rows[0]!).getByRole('link')).not.toHaveAttribute('aria-current');
    expect(within(rows[2]!).getByRole('link')).toHaveAttribute('aria-current', 'page');
  });

  it('keeps a completed lesson marked completed while it is open', () => {
    useProgress.getState().completeLesson('a1-l01');
    renderList('a1-l01');
    const row = screen.getAllByTestId('lesson-row')[0]!;
    expect(row).toHaveAttribute('data-state', 'completed');
    expect(within(row).getByRole('link')).toHaveAttribute('aria-current', 'page');
  });

  it('locks later lessons in sequential mode', () => {
    const rows = lessonRows(a1, emptyProgress(), undefined, 'sequential');
    expect(rows[0]!.state).toBe('current');
    // coming-soon takes priority over locked for lessons without content
    expect(rows[1]!.state).toBe('coming-soon');
  });
});

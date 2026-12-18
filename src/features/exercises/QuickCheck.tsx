import { ListChecks } from 'lucide-react';
import type { ExerciseItem } from '../../content/schema/index.ts';
import { ExerciseItemView } from './ExerciseItemView.tsx';

/** The short micro-check under a grammar slide, built from that slide's own examples. */
export function QuickCheck({ items, lessonId }: { items?: ExerciseItem[]; lessonId: string }) {
  if (!items?.length) return null;
  return (
    <section
      aria-label="Quick check"
      className="flex flex-col gap-3 rounded-2xl bg-surface-2 p-4 sm:p-5"
    >
      <h3 className="flex items-center gap-2 text-lg font-semibold">
        <ListChecks className="h-5 w-5 text-primary" aria-hidden="true" /> Quick check
      </h3>
      {items.map((it, i) => (
        <ExerciseItemView key={it.id} item={it} lessonId={lessonId} number={i + 1} />
      ))}
    </section>
  );
}

import { Hourglass } from 'lucide-react';
import type { Slide } from '../../content/schema/index.ts';

/** Fallback for slide types whose interactive component is not built yet. */
export function PendingSlide({ slide }: { slide: Slide }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong p-10 text-center">
      <Hourglass className="h-10 w-10 text-accent" aria-hidden="true" />
      <h2 className="text-2xl font-semibold">{slide.title ?? 'Coming soon'}</h2>
      <p className="text-muted">This interactive slide is being prepared.</p>
    </div>
  );
}

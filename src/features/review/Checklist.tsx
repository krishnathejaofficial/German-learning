import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import type { RichText as RichTextT } from '../../content/schema/index.ts';
import { RichText } from '../../components/ui/RichText.tsx';
import { useProgress } from '../../store/progress.ts';

/** Tickable list; ticks are saved to the lesson's progress. */
export function Checklist({
  lessonId,
  items,
  label,
  extra,
}: {
  lessonId: string;
  items: { id: string; text: RichTextT }[];
  label: string;
  extra?: (id: string, ticked: boolean) => ReactNode;
}) {
  const ticks = useProgress((s) => s.lessons[lessonId]?.ticks);
  const setTick = useProgress((s) => s.setTick);
  return (
    <ul className="flex flex-col gap-2" aria-label={label}>
      {items.map((it) => {
        const on = Boolean(ticks?.[it.id]);
        return (
          <li
            key={it.id}
            className={`flex flex-wrap items-center gap-3 rounded-2xl border-2 p-3 transition-colors ${
              on ? 'border-success bg-success-soft' : 'border-line bg-surface'
            }`}
          >
            <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={on}
                onChange={(e) => setTick(lessonId, it.id, e.target.checked)}
              />
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-focus ${
                  on ? 'border-success bg-surface text-success' : 'border-line-strong bg-surface'
                }`}
              >
                {on && <Check className="h-5 w-5" />}
              </span>
              <span className="text-lg">
                <RichText value={it.text} highlight />
              </span>
            </label>
            {extra?.(it.id, on)}
          </li>
        );
      })}
    </ul>
  );
}

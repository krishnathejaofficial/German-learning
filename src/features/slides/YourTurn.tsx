import type { ReactNode } from 'react';
import { MessageSquareText } from 'lucide-react';

/**
 * The "Your turn" activity box that follows a word table: a heading, numbered steps in plain
 * English, the choices, and the result sentence with its English meaning underneath.
 */
export function YourTurn({
  title,
  steps,
  children,
  result,
}: {
  title: string;
  steps: string[];
  children: ReactNode;
  result: ReactNode;
}) {
  return (
    <section
      aria-label={title}
      className="flex flex-col gap-4 rounded-2xl border-2 border-accent bg-surface p-4 sm:p-5"
    >
      <h3 className="flex items-center gap-2 text-xl font-semibold">
        <MessageSquareText className="h-5 w-5 text-primary" aria-hidden="true" />
        Your turn: {title}
      </h3>
      <ol className="flex flex-col gap-1 text-base">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-on-primary">
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
      {children}
      <div
        className="flex min-h-20 flex-col justify-center gap-1 rounded-xl bg-royal-900 p-4 text-ivory-50"
        aria-live="polite"
      >
        {result}
      </div>
    </section>
  );
}

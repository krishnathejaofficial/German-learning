import { useState } from 'react';
import { CircleCheck, CircleX, RotateCcw } from 'lucide-react';
import type { ExerciseItem } from '../../content/schema/index.ts';
import { RichText } from '../../components/ui/RichText.tsx';
import { useProgress } from '../../store/progress.ts';
import { shuffle } from '../../utils/format.ts';

type MC = Extract<ExerciseItem, { kind: 'multiple-choice' }>;

/** Single multiple-choice item: options shuffled, feedback with icon, text and colour. */
export function MultipleChoice({
  item,
  lessonId,
  title,
  onResult,
}: {
  item: MC;
  lessonId: string;
  title?: string;
  /** Called once, with the first answer's result. */
  onResult?: (correct: boolean) => void;
}) {
  const [options] = useState(() => shuffle(item.options));
  const [picked, setPicked] = useState<number | null>(null);
  const record = useProgress((s) => s.recordCheck);
  const [reported, setReported] = useState(false);
  const chosen = picked === null ? null : options[picked]!;

  return (
    <section
      className="rounded-2xl border border-line bg-surface-2 p-4 sm:p-5"
      aria-label={title ?? 'Quick check'}
    >
      <p className="text-xs font-bold uppercase tracking-wide text-muted">
        {title ?? 'Quick check'}
      </p>
      {item.prompt && (
        <p className="mt-1 text-lg font-bold">
          <RichText value={item.prompt} highlight />
        </p>
      )}
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((o, i) => {
          const isPicked = picked === i;
          const state = isPicked ? (o.correct ? 'right' : 'wrong') : 'idle';
          return (
            <li key={o.text.text} className="flex items-center gap-1">
              <button
                type="button"
                disabled={picked !== null && !isPicked}
                aria-pressed={isPicked}
                onClick={() => {
                  setPicked(i);
                  record(lessonId, item.id, o.correct);
                  if (!reported) {
                    setReported(true);
                    onResult?.(o.correct);
                  }
                }}
                className={`flex min-h-12 flex-1 items-center gap-2 rounded-xl border-2 px-3 text-left font-bold transition-colors disabled:opacity-60 ${
                  state === 'right'
                    ? 'border-success bg-success-soft text-success'
                    : state === 'wrong'
                      ? 'border-danger bg-danger-soft text-danger'
                      : 'border-line-strong bg-surface hover:border-primary'
                }`}
              >
                {state === 'right' && (
                  <CircleCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                {state === 'wrong' && <CircleX className="h-5 w-5 shrink-0" aria-hidden="true" />}
                <span
                  lang={o.text.lang}
                  className={state !== 'idle' ? '' : o.text.lang === 'de' ? 'text-de' : 'text-en'}
                >
                  {o.text.text}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="mt-3 min-h-6">
        {chosen && (
          <div
            className={`flex flex-wrap items-center gap-3 rounded-xl p-3 ${chosen.correct ? 'bg-success-soft text-success' : 'bg-danger-soft text-danger'}`}
          >
            {chosen.correct ? (
              <CircleCheck className="h-5 w-5" aria-hidden="true" />
            ) : (
              <CircleX className="h-5 w-5" aria-hidden="true" />
            )}
            <p className="flex-1 font-bold">
              {chosen.correct ? 'Correct. ' : 'Not quite. '}
              {chosen.feedback && (
                <span className="font-normal text-fg">
                  <RichText value={chosen.feedback} />
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={() => setPicked(null)}
              className="inline-flex min-h-10 items-center gap-1 rounded-lg px-2 text-sm font-bold text-fg hover:bg-black/5"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

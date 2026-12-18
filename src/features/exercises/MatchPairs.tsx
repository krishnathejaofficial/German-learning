import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import type { ExerciseItem } from '../../content/schema/index.ts';
import { shuffle } from '../../utils/format.ts';
import { Feedback } from './Feedback.tsx';

type Item = Extract<ExerciseItem, { kind: 'match-pairs' }>;

/** Tap an item on the left, then its partner on the right. Matched pairs lock in place. */
export function MatchPairs({ item, onResult }: { item: Item; onResult?: (ok: boolean) => void }) {
  const [right] = useState(() => shuffle(item.pairs.map((p, i) => ({ ...p.right, pair: i }))));
  const [selected, setSelected] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [miss, setMiss] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const done = matched.size === item.pairs.length;

  const pickRight = (pair: number) => {
    if (selected === null || matched.has(pair)) return;
    if (pair === selected) {
      const next = new Set(matched).add(pair);
      setMatched(next);
      setSelected(null);
      setMiss(null);
      if (next.size === item.pairs.length) onResult?.(mistakes === 0);
    } else {
      setMistakes((m) => m + 1);
      setMiss(pair);
    }
  };

  const cell = (state: 'idle' | 'selected' | 'matched' | 'miss') =>
    `flex min-h-12 w-full items-center gap-2 rounded-xl border-2 px-3 text-left font-bold transition-colors ${
      state === 'matched'
        ? 'border-success bg-success-soft text-success'
        : state === 'selected'
          ? 'border-primary bg-primary-soft text-on-primary-soft'
          : state === 'miss'
            ? 'border-danger bg-danger-soft text-danger'
            : 'border-line-strong bg-surface hover:border-primary'
    }`;

  return (
    <div className="flex flex-col gap-3" data-no-swipe>
      <p className="text-sm text-muted">Tap an item on the left, then its partner on the right.</p>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <ul className="flex flex-col gap-2">
          {item.pairs.map((p, i) => (
            <li key={i}>
              <button
                type="button"
                aria-pressed={selected === i}
                disabled={matched.has(i)}
                onClick={() => {
                  setSelected(i);
                  setMiss(null);
                }}
                className={cell(matched.has(i) ? 'matched' : selected === i ? 'selected' : 'idle')}
              >
                {matched.has(i) && <CircleCheck className="h-4 w-4 shrink-0" aria-hidden="true" />}
                <span lang={p.left.lang}>{p.left.text}</span>
              </button>
            </li>
          ))}
        </ul>
        <ul className="flex flex-col gap-2">
          {right.map((r) => (
            <li key={r.pair}>
              <button
                type="button"
                disabled={matched.has(r.pair)}
                onClick={() => pickRight(r.pair)}
                className={cell(
                  matched.has(r.pair) ? 'matched' : miss === r.pair ? 'miss' : 'idle',
                )}
              >
                {matched.has(r.pair) && (
                  <CircleCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span lang={r.lang}>{r.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div aria-live="polite">
        {miss !== null && !done && (
          <Feedback tone="wrong">That pair does not match. Try another.</Feedback>
        )}
        {done && (
          <Feedback tone="correct">
            {mistakes === 0 ? 'All pairs matched first time.' : 'All pairs matched.'}
          </Feedback>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import type { ExerciseItem } from '../../content/schema/index.ts';
import { Feedback } from './Feedback.tsx';

type Item = Extract<ExerciseItem, { kind: 'sort-categories' }>;

/** Tap a card, then the category it belongs to. */
export function SortCategories({
  item,
  onResult,
}: {
  item: Item;
  onResult?: (ok: boolean) => void;
}) {
  const [placed, setPlaced] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [miss, setMiss] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const done = Object.keys(placed).length === item.cards.length;

  const place = (categoryId: string) => {
    if (selected === null) return;
    const card = item.cards[selected]!;
    if (card.categoryId === categoryId) {
      const next = { ...placed, [selected]: categoryId };
      setPlaced(next);
      setSelected(null);
      setMiss(null);
      if (Object.keys(next).length === item.cards.length) onResult?.(mistakes === 0);
    } else {
      setMistakes((m) => m + 1);
      setMiss(card.text.text);
    }
  };

  return (
    <div className="flex flex-col gap-3" data-no-swipe>
      <p className="text-sm text-muted">Tap a card, then tap where it belongs.</p>
      <ul className="flex flex-wrap gap-2" aria-label="Cards to sort">
        {item.cards.map((c, i) =>
          placed[i] ? null : (
            <li key={i}>
              <button
                type="button"
                aria-pressed={selected === i}
                onClick={() => {
                  setSelected(i);
                  setMiss(null);
                }}
                className={`min-h-11 rounded-full border-2 px-4 font-bold transition-colors ${
                  selected === i
                    ? 'border-primary bg-primary-soft text-on-primary-soft'
                    : 'border-line-strong bg-surface hover:border-primary'
                }`}
              >
                <span lang={c.text.lang}>{c.text.text}</span>
              </button>
            </li>
          ),
        )}
      </ul>
      <div className="grid gap-3 sm:grid-cols-2">
        {item.categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col gap-2 rounded-xl border-2 border-line bg-surface-2 p-3"
          >
            <button
              type="button"
              onClick={() => place(cat.id)}
              disabled={selected === null}
              className="min-h-11 rounded-lg bg-primary px-3 font-bold text-on-primary disabled:opacity-60"
            >
              <span lang={cat.label.lang}>{cat.label.text}</span>
            </button>
            <ul className="flex flex-wrap gap-1.5">
              {item.cards.map((c, i) =>
                placed[i] === cat.id ? (
                  <li
                    key={i}
                    className="inline-flex items-center gap-1 rounded-full bg-success-soft px-3 py-1 text-sm font-bold text-success"
                  >
                    <CircleCheck className="h-4 w-4" aria-hidden="true" />
                    <span lang={c.text.lang}>{c.text.text}</span>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        ))}
      </div>
      <div aria-live="polite">
        {miss && !done && <Feedback tone="wrong">Think again about "{miss}".</Feedback>}
        {done && (
          <Feedback tone="correct">
            {mistakes === 0 ? 'Everything sorted first time.' : 'Everything is sorted.'}
          </Feedback>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '../../components/ui/Button.tsx';
import { Flag } from '../../components/ui/Flag.tsx';

/** Which language Test mode hides: the English meaning or the German word. */
export type Hide = 'en' | 'de';

/** Test-mode state for a list: which language is hidden and which rows are revealed. */
export function useTestMode(ids: string[]) {
  const [hide, setHideRaw] = useState<Hide>('en');
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const allShown = ids.length > 0 && ids.every((id) => revealed.has(id));
  return {
    hide,
    setHide: (h: Hide) => {
      setHideRaw(h);
      setRevealed(new Set());
    },
    isHidden: (id: string) => !revealed.has(id),
    reveal: (id: string) => setRevealed((s) => new Set(s).add(id)),
    toggleAll: () => setRevealed(allShown ? new Set() : new Set(ids)),
    revealedCount: ids.filter((id) => revealed.has(id)).length,
    allShown,
  };
}

/**
 * The bar above a list in Test mode: choose to hide English (students give the meaning) or
 * German (students give the German), see how many are revealed, and reveal or hide all.
 */
export function TestBar({ test, total }: { test: ReturnType<typeof useTestMode>; total: number }) {
  const options: { value: Hide; label: string; flag: string }[] = [
    { value: 'en', label: 'Hide English', flag: 'gb' },
    { value: 'de', label: 'Hide German', flag: 'de' },
  ];
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface-2 p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <div
          role="radiogroup"
          aria-label="Test mode"
          className="flex gap-1 rounded-xl border border-line bg-surface p-1"
        >
          {options.map((o) => {
            const on = test.hide === o.value;
            return (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => test.setHide(o.value)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-bold transition-colors ${
                  on ? 'bg-primary text-on-primary' : 'text-fg hover:bg-surface-2'
                }`}
              >
                <Flag code={o.flag} className="h-3.5" />
                {o.label}
              </button>
            );
          })}
        </div>
        <p className="text-sm">
          {test.hide === 'en'
            ? 'Students say the English meaning, then reveal.'
            : 'Students say the German, then reveal.'}{' '}
          <span className="font-bold">{test.revealedCount}</span> of {total} revealed.
        </p>
      </div>
      <Button variant="secondary" size="sm" onClick={test.toggleAll}>
        {test.allShown ? (
          <EyeOff className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Eye className="h-4 w-4" aria-hidden="true" />
        )}
        {test.allShown ? 'Hide all' : 'Reveal all'}
      </Button>
    </div>
  );
}

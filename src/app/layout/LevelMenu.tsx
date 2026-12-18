import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Check, ChevronDown } from 'lucide-react';
import type { LevelMeta } from '../../content/schema/index.ts';
import { levels } from '../../content/registry.ts';

/** Compact level switcher for small screens: one button, a popover list of the four levels. */
export function LevelMenu({ current }: { current: LevelMeta | undefined }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={current ? `Level ${current.code}, change level` : 'Choose level'}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-11 items-center gap-1 rounded-xl border border-line bg-surface px-3 text-sm font-bold"
      >
        {current?.code ?? 'Level'}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <ul
          id={id}
          className="absolute right-0 top-12 z-50 w-56 rounded-xl border border-line bg-surface p-1 shadow-[var(--shadow)]"
        >
          {levels.map((l) => (
            <li key={l.id}>
              <Link
                to={`/level/${l.id}`}
                onClick={() => setOpen(false)}
                aria-current={l.id === current?.id ? 'page' : undefined}
                className="flex min-h-11 items-center gap-2 rounded-lg px-3 hover:bg-surface-2"
              >
                <span className="w-8 font-bold">{l.code}</span>
                <span className="flex-1 text-muted">{l.name}</span>
                {l.id === current?.id && (
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

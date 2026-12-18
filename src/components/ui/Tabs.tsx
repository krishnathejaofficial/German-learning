import { useRef, type KeyboardEvent } from 'react';
import type { LucideIcon } from 'lucide-react';

/** Segmented control with tab semantics and arrow-key navigation. */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icon?: LucideIcon }[];
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    e.stopPropagation();
    const i = options.findIndex((o) => o.value === value);
    const next =
      options[(i + (e.key === 'ArrowRight' ? 1 : -1) + options.length) % options.length]!;
    onChange(next.value);
    requestAnimationFrame(() =>
      ref.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus(),
    );
  };
  return (
    <div
      ref={ref}
      role="tablist"
      aria-label={label}
      onKeyDown={onKey}
      className="inline-flex rounded-xl border border-line bg-surface p-0.5"
      data-no-swipe
    >
      {options.map((o) => {
        const active = o.value === value;
        const I = o.icon;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-[10px] px-3 text-sm font-bold transition-colors ${
              active ? 'bg-primary text-on-primary' : 'text-muted hover:text-fg'
            }`}
          >
            {I && <I className="h-4 w-4" aria-hidden="true" />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

import { useEffect, useId, useRef, useState } from 'react';
import { AArrowDown, AArrowUp, RotateCcw } from 'lucide-react';
import { IconButton } from '../../components/ui/Button.tsx';
import {
  clampTextScale,
  TEXT_SCALE,
  TEXT_SCALE_PRESETS,
  useSettings,
} from '../../store/settings.ts';

/**
 * Slide text size from 50% to 200%: a slider, preset sizes and a reset. It scales the slide
 * content only; menus and buttons keep their size.
 * Used in the settings page and inside the player's text size pop-up.
 */
export function TextScaleSlider() {
  const scale = useSettings((s) => s.textScale);
  const set = useSettings((s) => s.set);
  const id = useId();
  const apply = (v: number) => set({ textScale: clampTextScale(v) });
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="font-bold">
          Slide text size
        </label>
        <span className="text-lg font-bold tabular-nums" aria-hidden="true">
          {scale}%
        </span>
      </div>
      <div className="flex items-center gap-2">
        <IconButton
          label="Smaller text"
          onClick={() => apply(scale - TEXT_SCALE.step)}
          disabled={scale <= TEXT_SCALE.min}
          className="disabled:opacity-40"
        >
          <AArrowDown className="h-5 w-5" aria-hidden="true" />
        </IconButton>
        <input
          id={id}
          type="range"
          min={TEXT_SCALE.min}
          max={TEXT_SCALE.max}
          step={5}
          value={scale}
          aria-valuetext={`${scale}%`}
          onChange={(e) => apply(Number(e.target.value))}
          className="h-11 min-w-0 flex-1 accent-[var(--primary)]"
        />
        <IconButton
          label="Larger text"
          onClick={() => apply(scale + TEXT_SCALE.step)}
          disabled={scale >= TEXT_SCALE.max}
          className="disabled:opacity-40"
        >
          <AArrowUp className="h-5 w-5" aria-hidden="true" />
        </IconButton>
      </div>
      <div role="group" aria-label="Preset text sizes" className="flex flex-wrap gap-2">
        {TEXT_SCALE_PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => apply(p)}
            aria-pressed={scale === p}
            className={`min-h-11 min-w-14 rounded-xl border px-3 text-sm font-bold tabular-nums transition-colors ${
              scale === p
                ? 'border-primary bg-primary text-on-primary'
                : 'border-line-strong bg-surface hover:border-primary'
            }`}
          >
            {p}%
          </button>
        ))}
        <button
          type="button"
          onClick={() => apply(TEXT_SCALE.normal)}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-bold text-primary hover:bg-surface-2"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset to 100%
        </button>
      </div>
    </div>
  );
}

/** Compact control for the player's bottom bar: smaller, the size (opens all options), larger. */
export function TextScaleControl() {
  const scale = useSettings((s) => s.textScale);
  const set = useSettings((s) => s.set);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const apply = (v: number) => set({ textScale: clampTextScale(v) });

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  return (
    <div ref={box} className="relative hidden lg:block" data-no-swipe>
      <div
        role="group"
        aria-label="Slide text size"
        className="flex items-center rounded-xl border border-line-strong"
      >
        <IconButton
          label="Smaller text"
          onClick={() => apply(scale - TEXT_SCALE.step)}
          disabled={scale <= TEXT_SCALE.min}
          className="disabled:opacity-40"
        >
          <AArrowDown className="h-5 w-5" aria-hidden="true" />
        </IconButton>
        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`Slide text size ${scale}%. Show all text sizes`}
          className="min-h-11 min-w-14 rounded-lg px-1 text-sm font-bold tabular-nums underline decoration-dotted underline-offset-4 hover:bg-surface-2"
        >
          {scale}%
        </button>
        <IconButton
          label="Larger text"
          onClick={() => apply(scale + TEXT_SCALE.step)}
          disabled={scale >= TEXT_SCALE.max}
          className="disabled:opacity-40"
        >
          <AArrowUp className="h-5 w-5" aria-hidden="true" />
        </IconButton>
      </div>
      {open && (
        <div
          id={panelId}
          className="absolute bottom-full right-0 z-40 mb-3 w-[26rem] max-w-[90vw] rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow)]"
        >
          <TextScaleSlider />
        </div>
      )}
    </div>
  );
}

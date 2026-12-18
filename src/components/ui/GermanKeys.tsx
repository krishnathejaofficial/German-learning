import type { RefObject } from 'react';

const KEYS = ['ä', 'ö', 'ü', 'ß'];

/** Buttons that insert German letters at the caret, for learners without a German keyboard. */
export function GermanKeys({
  inputRef,
  value,
  onChange,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (v: string) => void;
}) {
  const insert = (k: string) => {
    const el = inputRef.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    const next = value.slice(0, start) + k + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + k.length, start + k.length);
    });
  };
  return (
    <span className="inline-flex gap-1" role="group" aria-label="German letters">
      {KEYS.map((k) => (
        <button
          key={k}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => insert(k)}
          aria-label={`Insert ${k}`}
          lang="de"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong bg-surface text-lg font-bold hover:border-primary"
        >
          {k}
        </button>
      ))}
    </span>
  );
}

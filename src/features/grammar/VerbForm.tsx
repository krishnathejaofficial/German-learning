import type { ReactNode } from 'react';

/** Underlines every ß so learners notice it (it is a single sharp "s" sound). */
export function markSharpS(text: string): ReactNode {
  if (!text.includes('ß')) return text;
  return text.split(/(ß)/).map((part, i) =>
    part === 'ß' ? (
      <span key={i} className="underline decoration-accent decoration-2 underline-offset-4">
        ß
      </span>
    ) : (
      part
    ),
  );
}

/** A verb form with the stem and the ending visually split (for example komm + st). */
export function VerbForm({
  stem,
  ending,
  split = true,
  stemChange = false,
}: {
  stem: string;
  ending: string;
  split?: boolean;
  stemChange?: boolean;
}) {
  return (
    <span lang="de" className="font-bold">
      <span
        className={
          stemChange && split
            ? 'rounded bg-accent-soft px-0.5 text-on-accent-soft'
            : split
              ? 'text-fg'
              : 'text-ending'
        }
      >
        {markSharpS(stem)}
      </span>
      {ending &&
        (split ? (
          <span className="ml-px rounded bg-surface px-1 text-ending ring-1 ring-ending">
            {ending}
          </span>
        ) : (
          <span className="text-ending">{ending}</span>
        ))}
    </span>
  );
}

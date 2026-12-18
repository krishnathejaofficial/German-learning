import type { RichText as RichTextT } from '../../content/schema/index.ts';
import { Speakable } from '../speech/Speakable.tsx';

/** Renders mixed-language runs. German runs are tap-to-hear; every run carries its lang. */
export function RichText({ value, className = '' }: { value: RichTextT; className?: string }) {
  return (
    <span className={className}>
      {value.map((run, i) =>
        run.lang === 'de' ? (
          <Speakable key={i} item={run} />
        ) : (
          <span key={i} lang="en">
            {run.text}
          </span>
        ),
      )}
    </span>
  );
}

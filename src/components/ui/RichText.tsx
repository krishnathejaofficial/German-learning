import type { RichText as RichTextT } from '../../content/schema/index.ts';
import { LangSpan } from './LangSpan.tsx';

/** Renders mixed-language runs; every run carries its lang. */
export function RichText({ value, className = '' }: { value: RichTextT; className?: string }) {
  return (
    <span className={className}>
      {value.map((run, i) => (
        <LangSpan key={i} item={run} />
      ))}
    </span>
  );
}

import type { RichText as RichTextT } from '../../content/schema/index.ts';
import { LangSpan } from './LangSpan.tsx';

/**
 * Renders mixed-language runs; every run carries its lang. With `highlight`, German runs inside
 * English explanations are bold and blue (the course colour key), so learners spot them at once.
 */
export function RichText({
  value,
  className = '',
  highlight = false,
}: {
  value: RichTextT;
  className?: string;
  highlight?: boolean;
}) {
  return (
    <span className={className}>
      {value.map((run, i) => (
        <LangSpan
          key={i}
          item={run}
          {...(highlight && run.lang === 'de' ? { className: 'font-bold text-de' } : {})}
        />
      ))}
    </span>
  );
}

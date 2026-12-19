import type { ReactNode } from 'react';
import { Eye } from 'lucide-react';
import type { VocabRow } from '../../content/schema/index.ts';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { Badge } from '../../components/ui/Badge.tsx';
import type { Hide } from './TestMode.tsx';

/** Shared three-column grid (German, English, Example) for rows and their ColumnHeads. */
export const VOCAB_GRID = 'md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.2fr)]';

const TAG_LABEL = { regional: 'Regional', formal: 'Formal', informal: 'Informal' } as const;

export function Tags({ tags }: { tags: VocabRow['tags'] }) {
  if (!tags?.length) return null;
  return (
    <span className="flex flex-wrap gap-1">
      {tags.map((t) => (
        <Badge key={t} tone={t}>
          {TAG_LABEL[t]}
        </Badge>
      ))}
    </span>
  );
}

/** The dashed "Show ..." button that stands in for a hidden cell in Test mode. */
export function Concealed({
  label,
  onReveal,
}: {
  label: string;
  onReveal?: (() => void) | undefined;
}) {
  return (
    <button
      type="button"
      onClick={onReveal}
      className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border-2 border-dashed border-line-strong bg-surface px-3 text-sm font-bold text-fg hover:border-primary"
    >
      <Eye className="h-4 w-4" aria-hidden="true" /> {label}
    </button>
  );
}

/**
 * One German / English / Example row. Every column has its colour-key tint over the whole
 * cell (German blue, English teal, Example violet). In Test mode one language is hidden:
 * `hide="en"` hides the meaning, `hide="de"` hides the German word and the German example.
 */
export function TriRow({
  de,
  en,
  ex,
  exHiddenWhenDe = true,
  hide,
  onReveal,
  grid = VOCAB_GRID,
}: {
  de: ReactNode;
  en: ReactNode;
  ex?: ReactNode;
  exHiddenWhenDe?: boolean;
  hide?: Hide | undefined;
  onReveal?: (() => void) | undefined;
  grid?: string;
}) {
  return (
    <li className={`grid gap-2 rounded-2xl border border-line bg-surface p-2 ${grid}`}>
      <div className="flex min-w-0 flex-col justify-center gap-1 rounded-xl border-l-4 border-de bg-de-soft px-4 py-3">
        {hide === 'de' ? <Concealed label="Show German" onReveal={onReveal} /> : de}
      </div>
      <div className="flex min-w-0 flex-col justify-center rounded-xl bg-en-soft px-4 py-3">
        {hide === 'en' ? <Concealed label="Show meaning" onReveal={onReveal} /> : en}
      </div>
      <div className="flex min-w-0 flex-col justify-center rounded-xl bg-ex-soft px-4 py-3">
        {hide === 'de' && exHiddenWhenDe ? (
          <span className="text-sm font-bold text-muted">Example hidden</span>
        ) : (
          ex
        )}
      </div>
    </li>
  );
}

/** One vocabulary row: German, English, example. Stacks as a card on small screens. */
export function VocabRowView({
  row,
  hide,
  onReveal,
}: {
  row: VocabRow;
  hide?: Hide | undefined;
  onReveal?: () => void;
}) {
  const ex = row.example;
  return (
    <TriRow
      hide={hide}
      onReveal={onReveal}
      exHiddenWhenDe={Boolean(ex?.de)}
      de={
        <>
          <p className="de-text text-de">
            <LangSpan item={row.de} />
          </p>
          <Tags tags={row.tags} />
        </>
      }
      en={
        <span className="text-lg font-bold text-en" lang="en">
          {row.en.text}
        </span>
      }
      ex={
        ex ? (
          <div className="text-base leading-relaxed">
            {ex.usage && (
              <p className="italic text-fg" lang="en">
                {ex.usage}
              </p>
            )}
            {ex.de && (
              <p className="font-bold text-ex">
                <LangSpan item={ex.de} />
              </p>
            )}
            {ex.en && hide !== 'en' && (
              <p className="font-medium text-en" lang="en">
                {ex.en.text}
              </p>
            )}
          </div>
        ) : undefined
      }
    />
  );
}

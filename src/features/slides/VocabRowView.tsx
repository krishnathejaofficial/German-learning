import type { VocabRow } from '../../content/schema/index.ts';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { Badge } from '../../components/ui/Badge.tsx';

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

/** One vocabulary row: German, English, example. Stacks as a card on small screens. */
export function VocabRowView({
  row,
  hideEnglish = false,
  onReveal,
}: {
  row: VocabRow;
  hideEnglish?: boolean;
  onReveal?: () => void;
}) {
  const ex = row.example;
  return (
    <li className="grid gap-3 rounded-2xl border border-line bg-surface p-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.2fr)] md:items-center">
      <div className="min-w-0">
        <p className="de-text">
          <LangSpan item={row.de} />
        </p>
        <Tags tags={row.tags} />
      </div>
      <div className="flex items-center gap-2 md:pl-2">
        {hideEnglish ? (
          <button
            type="button"
            onClick={onReveal}
            className="inline-flex min-h-10 items-center rounded-lg border border-dashed border-line-strong px-3 text-sm font-bold text-muted hover:text-fg"
          >
            Show meaning
          </button>
        ) : (
          <span className="text-lg" lang="en">
            {row.en.text}
          </span>
        )}
      </div>
      {ex ? (
        <div className="text-sm leading-relaxed md:text-base">
          {ex.usage && (
            <p className="text-muted" lang="en">
              {ex.usage}
            </p>
          )}
          {ex.de && (
            <p className="font-bold">
              <LangSpan item={ex.de} />
            </p>
          )}
          {ex.en && !hideEnglish && (
            <p className="text-muted" lang="en">
              {ex.en.text}
            </p>
          )}
        </div>
      ) : (
        <div className="hidden md:block" />
      )}
    </li>
  );
}

import { CircleHelp, Quote, User, Zap, type LucideIcon } from 'lucide-react';
import { Flag } from './Flag.tsx';

/**
 * The course colour key. Every coloured role also carries a label and a flag or icon,
 * so colour is never the only signal.
 *   German  = blue   + German flag
 *   English = green  + UK flag
 *   Example = violet + quote mark
 * Grammar roles (inside German sentences):
 *   Pronoun = pink + person icon, Verb = orange-red + bolt icon, Question word = amber + ? icon
 */
export type KeyKind = 'de' | 'en' | 'ex' | 'pronoun' | 'verb' | 'question';

const KEY: Record<KeyKind, { label: string; cls: string; flag?: string; icon?: LucideIcon }> = {
  de: { label: 'German', cls: 'bg-de-soft text-de', flag: 'de' },
  en: { label: 'English', cls: 'bg-en-soft text-en', flag: 'gb' },
  ex: { label: 'Example', cls: 'bg-ex-soft text-ex', icon: Quote },
  pronoun: { label: 'Pronoun', cls: 'bg-pronoun-soft text-pronoun', icon: User },
  verb: { label: 'Verb', cls: 'bg-ending-soft text-ending', icon: Zap },
  question: { label: 'Question word', cls: 'bg-question-soft text-question', icon: CircleHelp },
};

/** Text colour for each key, for words marked inside a sentence. */
export const KEY_TEXT: Record<KeyKind, string> = {
  de: 'text-de',
  en: 'text-en',
  ex: 'text-ex',
  pronoun: 'text-pronoun',
  verb: 'text-ending',
  question: 'text-question',
};

export function KeyChip({ kind, label }: { kind: KeyKind; label?: string | undefined }) {
  const k = KEY[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-bold ${k.cls}`}
    >
      {k.flag ? (
        <Flag code={k.flag} className="h-3" />
      ) : (
        k.icon && <k.icon className="h-3 w-3" aria-hidden="true" />
      )}
      {label ?? k.label}
    </span>
  );
}

/**
 * Column headings for the German / English / Example tables. On small screens, where the cells
 * stack, the same chips show as a one-line legend instead.
 */
export function ColumnHeads({
  grid,
  columns = ['de', 'en', 'ex'],
}: {
  grid: string;
  columns?: KeyKind[];
}) {
  return (
    <>
      {/* Same frame as a row (1px border + p-2), so every heading sits exactly over its column. */}
      <div className={`hidden gap-2 rounded-2xl border border-transparent px-2 md:grid ${grid}`}>
        {columns.map((c) => {
          const k = KEY[c];
          return (
            <span
              key={c}
              className={`flex items-center justify-center gap-2 rounded-xl border-b-4 border-current px-3 py-2.5 text-lg font-bold ${k.cls}`}
            >
              {k.flag ? (
                <Flag code={k.flag} className="h-4" />
              ) : (
                k.icon && <k.icon className="h-4 w-4" aria-hidden="true" />
              )}
              {k.label}
            </span>
          );
        })}
      </div>
      <p className="flex flex-wrap items-center gap-2 md:hidden">
        <span className="text-sm text-muted">Colour key:</span>
        {columns.map((c) => (
          <KeyChip key={c} kind={c} />
        ))}
      </p>
    </>
  );
}

/** A one-line legend of chips, for slides that colour words inside sentences. */
export function KeyLegend({
  kinds,
  labels = {},
}: {
  kinds: KeyKind[];
  labels?: Partial<Record<KeyKind, string>>;
}) {
  return (
    <p className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-muted">Colour key:</span>
      {kinds.map((k) => (
        <KeyChip key={k} kind={k} label={labels[k]} />
      ))}
    </p>
  );
}

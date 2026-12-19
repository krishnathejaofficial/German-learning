import { BookMarked, Info, Lightbulb, Landmark } from 'lucide-react';
import type { Callout as CalloutT } from '../../content/schema/index.ts';
import { RichText } from './RichText.tsx';

const STYLE: Record<CalloutT['kind'], { icon: typeof Info; label: string; cls: string }> = {
  'native-tip': {
    icon: Lightbulb,
    label: 'Native tip',
    cls: 'border-accent bg-accent-soft text-on-accent-soft',
  },
  note: { icon: Info, label: 'Note', cls: 'border-line-strong bg-surface-2 text-fg' },
  grammar: {
    icon: BookMarked,
    label: 'Grammar',
    cls: 'border-primary bg-primary-soft text-on-primary-soft',
  },
  culture: { icon: Landmark, label: 'Culture', cls: 'border-line-strong bg-surface-2 text-fg' },
};

export function Callout({ callout }: { callout: CalloutT }) {
  const s = STYLE[callout.kind];
  const I = s.icon;
  return (
    <aside
      className={`rounded-xl border-l-4 p-4 ${s.cls}`}
      aria-label={`${s.label}: ${callout.title}`}
    >
      <p className="mb-1 flex items-center gap-2 text-sm font-bold">
        <I className="h-4 w-4" aria-hidden="true" />
        <span className="uppercase tracking-wide">{s.label}</span>
        <span aria-hidden="true">·</span>
        <span className="normal-case tracking-normal">{callout.title}</span>
      </p>
      {callout.body.map((p, i) => (
        <p key={i} className="leading-relaxed">
          <RichText value={p} highlight />
        </p>
      ))}
    </aside>
  );
}

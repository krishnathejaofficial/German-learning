import type { ReactNode } from 'react';
import { CircleCheck, CircleX, Eye, TriangleAlert } from 'lucide-react';

export type FeedbackTone = 'correct' | 'almost' | 'wrong' | 'shown';

const STYLE: Record<FeedbackTone, { cls: string; icon: typeof CircleCheck; label: string }> = {
  correct: { cls: 'bg-success-soft text-success', icon: CircleCheck, label: 'Correct.' },
  almost: { cls: 'bg-accent-soft text-on-accent-soft', icon: TriangleAlert, label: 'Almost.' },
  wrong: { cls: 'bg-danger-soft text-danger', icon: CircleX, label: 'Not quite.' },
  shown: { cls: 'bg-primary-soft text-on-primary-soft', icon: Eye, label: 'Correct answer' },
};

/** Result banner: icon, a text verdict and colour, never colour alone. */
export function Feedback({
  tone,
  children,
  actions,
}: {
  tone: FeedbackTone;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  const s = STYLE[tone];
  const I = s.icon;
  return (
    <div className={`flex flex-wrap items-start gap-3 rounded-xl p-3 ${s.cls}`}>
      <I className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="font-bold">{s.label}</p>
        {children && <div className="text-fg">{children}</div>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

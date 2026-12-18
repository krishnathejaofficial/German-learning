import type { ReactNode } from 'react';

type Tone = 'formal' | 'informal' | 'neutral' | 'regional' | 'gold';
const TONES: Record<Tone, string> = {
  formal: 'bg-primary-soft text-on-primary-soft border-primary/30',
  informal: 'bg-success-soft text-success border-success/30',
  neutral: 'bg-surface-2 text-muted border-line',
  regional: 'bg-accent-soft text-on-accent-soft border-accent/50',
  gold: 'bg-accent-soft text-on-accent-soft border-accent/50',
};

export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-bold ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}

import { useState } from 'react';
import { ArrowLeft, ArrowRight, CircleCheck, RotateCcw } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { Badge } from '../../components/ui/Badge.tsx';
import { Button } from '../../components/ui/Button.tsx';

/** Step-by-step partner role-play. A switch repeats it with formal Sie where the content allows. */
export default function RoleplaySlide({ slide }: SlideProps<SlideOf<'roleplay'>>) {
  const [step, setStep] = useState(0);
  const hasFormal = slide.steps.some((s) => s.formalPrompts);
  const [formal, setFormal] = useState(slide.register === 'formal');
  const done = step >= slide.steps.length;
  const current = slide.steps[step];
  const prompts = current
    ? formal && current.formalPrompts
      ? current.formalPrompts
      : current.prompts
    : [];

  return (
    <SlideFrame slide={slide}>
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone={formal ? 'formal' : 'informal'}>
          {formal ? 'Formal (Sie)' : 'Informal (du)'}
        </Badge>
        <p className="text-lg">
          <RichText value={slide.setup} highlight />
        </p>
      </div>

      {hasFormal && (
        <label className="flex min-h-11 items-center gap-2 self-start font-bold">
          <input
            type="checkbox"
            checked={formal}
            onChange={(e) => setFormal(e.target.checked)}
            className="h-5 w-5 accent-[var(--primary)]"
          />
          {slide.variants?.[0] ?? 'Use formal Sie'}
        </label>
      )}

      <ol className="flex flex-wrap gap-2" aria-label="Steps">
        {slide.steps.map((_s, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setStep(i)}
              aria-current={i === step ? 'step' : undefined}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 px-3 text-sm font-bold ${
                i === step
                  ? 'border-primary bg-primary text-on-primary'
                  : i < step
                    ? 'border-success bg-success-soft text-success'
                    : 'border-line-strong bg-surface'
              }`}
            >
              {i < step && <CircleCheck className="h-4 w-4" aria-hidden="true" />}
              Step {i + 1}
            </button>
          </li>
        ))}
      </ol>

      <div aria-live="polite" className="min-h-48">
        {done ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-accent bg-surface p-6 text-center">
            <CircleCheck className="h-9 w-9 text-success" aria-hidden="true" />
            <p className="text-xl font-bold">You have finished the role-play.</p>
            {slide.extension && (
              <p className="text-muted">
                <RichText value={slide.extension} highlight />
              </p>
            )}
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="secondary" onClick={() => setStep(0)}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start again
              </Button>
              {hasFormal && !formal && (
                <Button
                  onClick={() => {
                    setFormal(true);
                    setStep(0);
                  }}
                >
                  Repeat with formal Sie
                </Button>
              )}
            </div>
          </div>
        ) : (
          current && (
            <div className="flex flex-col gap-4 rounded-2xl border border-line border-l-4 border-l-ex bg-surface p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-muted">
                Step {step + 1} of {slide.steps.length}
              </p>
              <p className="text-xl font-bold text-en">{current.instruction}</p>
              <ul className="flex flex-wrap gap-2">
                {prompts.map((p, i) => (
                  <li
                    key={i}
                    className="rounded-2xl border-2 border-de bg-de-soft px-4 py-2 text-lg font-bold text-de"
                  >
                    <LangSpan item={p} />
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="secondary"
                  disabled={step === 0}
                  onClick={() => setStep((s) => s - 1)}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous step
                </Button>
                <Button onClick={() => setStep((s) => s + 1)}>
                  {step === slide.steps.length - 1 ? 'Finish' : 'Next step'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )
        )}
      </div>
    </SlideFrame>
  );
}

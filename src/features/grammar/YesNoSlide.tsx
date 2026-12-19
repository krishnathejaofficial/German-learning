import { useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { ArrowLeftRight } from 'lucide-react';
import type { LangText, SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { QuickCheck } from '../exercises/QuickCheck.tsx';
import { KeyLegend } from '../../components/ui/ColourKey.tsx';
import { PRONOUN_WORDS } from '../../components/ui/MarkedSentence.tsx';

const PRONOUNS = new Set(PRONOUN_WORDS.map((p) => p.toLowerCase()));

const key = (w: string) => w.toLowerCase().replace(/[.,!?]/g, '');

/** Statement to question: the verb moves from position 2 to position 1. */
export default function YesNoSlide({ slide, lesson }: SlideProps<SlideOf<'yes-no-transformer'>>) {
  return (
    <SlideFrame slide={slide}>
      <KeyLegend kinds={['verb', 'pronoun']} />
      <ul className="flex flex-col gap-3">
        {slide.items.map((it, i) => (
          <Transformer key={i} id={`yn-${i}`} statement={it.statement} question={it.question} />
        ))}
      </ul>
      <p className="rounded-xl border-l-4 border-primary bg-primary-soft p-4 text-on-primary-soft">
        <RichText value={slide.answerTip} highlight />
      </p>
      <QuickCheck items={slide.check} lessonId={lesson.id} />
    </SlideFrame>
  );
}

function Transformer({
  id,
  statement,
  question,
}: {
  id: string;
  statement: LangText;
  question: LangText;
}) {
  const [asQuestion, setAsQuestion] = useState(false);
  const verbKey = key(statement.text.split(' ')[1] ?? '');
  const words = (asQuestion ? question : statement).text.split(' ');
  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-muted">
          {asQuestion ? 'Question' : 'Statement'}
        </p>
        <LayoutGroup id={id}>
          <p lang="de" className="mt-1 flex flex-wrap gap-x-2 text-2xl font-bold">
            {words.map((w) => {
              const isVerb = key(w) === verbKey;
              const isPronoun = !isVerb && PRONOUNS.has(key(w));
              return (
                <motion.span
                  key={key(w)}
                  layout
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className={
                    isVerb
                      ? 'rounded bg-ending-soft px-1 font-extrabold text-ending underline decoration-2 underline-offset-4'
                      : isPronoun
                        ? 'text-pronoun'
                        : 'text-de'
                  }
                >
                  {w}
                </motion.span>
              );
            })}
          </p>
        </LayoutGroup>
      </div>
      <Button variant="soft" size="sm" onClick={() => setAsQuestion((q) => !q)}>
        <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
        {asQuestion ? 'Back to the statement' : 'Make it a question'}
      </Button>
    </li>
  );
}

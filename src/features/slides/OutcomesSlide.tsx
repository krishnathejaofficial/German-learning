import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from './SlideFrame.tsx';
import { Icon } from '../../components/ui/Icon.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { OutcomesIllustration } from './OutcomesIllustration.tsx';

/** Rotating colour-key accents, so each outcome row is easy to tell apart. */
const ACCENTS = [
  'border-l-de text-de',
  'border-l-en text-en',
  'border-l-ex text-ex',
  'border-l-pronoun text-pronoun',
  'border-l-question text-question',
  'border-l-ending text-ending',
];

export default function OutcomesSlide({ slide, lesson }: SlideProps<SlideOf<'outcomes'>>) {
  return (
    <SlideFrame slide={slide}>
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
        <div className="flex flex-col gap-3">
          <p className="text-lg font-medium text-muted">{slide.lead}</p>
          <ol className="flex flex-col gap-2">
            {lesson.outcomes.map((o, i) => {
              const accent = ACCENTS[i % ACCENTS.length]!;
              return (
                <motion.li
                  key={o.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.3 }}
                  className={`flex items-center gap-3 rounded-2xl border border-line border-l-4 bg-surface px-4 py-3 shadow-[var(--shadow)] ${accent}`}
                >
                  <span className="w-6 shrink-0 text-center font-serif text-lg font-extrabold">
                    {i + 1}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <Icon name={o.icon} className="h-5 w-5 shrink-0" />
                  <span className="text-base leading-snug text-fg sm:text-lg">
                    <span className="sr-only">Outcome {i + 1}: </span>
                    <RichText value={o.text} highlight />
                  </span>
                </motion.li>
              );
            })}
          </ol>
        </div>
        <OutcomesIllustration className="mx-auto w-full max-w-xs lg:max-w-none" />
      </div>
    </SlideFrame>
  );
}

import { motion } from 'motion/react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from './SlideFrame.tsx';
import { Icon } from '../../components/ui/Icon.tsx';
import { RichText } from '../../components/ui/RichText.tsx';

export default function OutcomesSlide({ slide, lesson }: SlideProps<SlideOf<'outcomes'>>) {
  return (
    <SlideFrame slide={slide}>
      <p className="text-lg text-muted">{slide.lead}</p>
      <ol className="grid gap-3 sm:grid-cols-2">
        {lesson.outcomes.map((o, i) => (
          <motion.li
            key={o.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i, duration: 0.3 }}
            className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow)]"
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-on-primary-soft">
              <Icon name={o.icon} className="h-5 w-5" />
            </span>
            <span className="pt-1.5 text-base leading-relaxed">
              <span className="sr-only">Outcome {i + 1}: </span>
              <RichText value={o.text} />
            </span>
          </motion.li>
        ))}
      </ol>
    </SlideFrame>
  );
}

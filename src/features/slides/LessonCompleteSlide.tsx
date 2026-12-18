import { motion } from 'motion/react';
import { CircleCheck, Trophy } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { SwirlBackground } from '../../components/ui/Ornament.tsx';

export default function LessonCompleteSlide({
  slide,
  lesson,
  onNext,
}: SlideProps<SlideOf<'lesson-complete'>>) {
  const covered = lesson.sections.filter((s) => s.id !== slide.sectionId);
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-line bg-surface p-8 text-center shadow-[var(--shadow)] sm:p-12">
      <SwirlBackground />
      <div className="relative flex flex-col items-center gap-4">
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 14 }}
          className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-royal-900 text-gold-400 shadow-lg"
        >
          <Trophy className="h-10 w-10" aria-hidden="true" />
        </motion.span>
        {slide.title && <h2 className="text-3xl font-semibold">{slide.title}</h2>}
        <p className="max-w-lg text-lg">
          <RichText value={slide.message} />
        </p>
        <ul className="flex flex-wrap justify-center gap-2" aria-label="Sections covered">
          {covered.map((s) => (
            <li
              key={s.id}
              className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1 text-sm font-bold text-success"
            >
              <CircleCheck className="h-4 w-4" aria-hidden="true" /> {s.title}
            </li>
          ))}
        </ul>
        <Button size="lg" onClick={onNext} className="mt-2">
          <CircleCheck className="h-5 w-5" aria-hidden="true" /> Mark lesson as completed
        </Button>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { Icon } from '../../components/ui/Icon.tsx';
import { SwirlBackground } from '../../components/ui/Ornament.tsx';
import { SpeakButton } from '../../components/speech/SpeakButton.tsx';
import { usePrimaryAudio } from '../lesson-player/primaryAudio.tsx';
import { playSequence } from '../../services/speech/player.ts';

export default function CoverSlide({ slide, onNext }: SlideProps<SlideOf<'cover'>>) {
  usePrimaryAudio(() => void playSequence([[slide.kicker, slide.heading]], { key: 'cover' }));
  return (
    <section
      className="relative isolate overflow-hidden rounded-3xl bg-royal-900 px-6 py-9 text-center text-ivory-50 shadow-[var(--shadow)] sm:px-12 sm:py-11"
      aria-labelledby="cover-heading"
    >
      <SwirlBackground />
      <div className="relative flex flex-col items-center gap-3">
        <motion.p
          lang="de"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-bold uppercase tracking-[0.3em] text-gold-400"
        >
          {slide.kicker.text}
        </motion.p>
        <motion.h2
          id="cover-heading"
          lang="de"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="font-serif text-5xl font-bold text-ivory-50 sm:text-6xl"
        >
          {slide.heading.text}
        </motion.h2>
        <motion.p
          lang="en"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-xl text-ivory-50/90"
        >
          {slide.subtitle.text}
        </motion.p>
        <div className="flex items-center gap-2">
          <SpeakButton item={slide.heading} size="lg" tone="onDark" />
          <SpeakButton item={slide.subtitle} size="sm" showSlow={false} tone="onDark" />
        </div>
        <div
          className="my-2 h-px w-40 bg-gradient-to-r from-transparent via-gold-400 to-transparent"
          aria-hidden="true"
        />
        <ul className="flex flex-wrap justify-center gap-2" aria-label="Focus of this lesson">
          {slide.focus.map((f, i) => (
            <motion.li
              key={f.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.06 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-bold"
            >
              <Icon name={f.icon} className="h-4 w-4 text-gold-400" />
              {f.label}
            </motion.li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onNext}
          className="mt-2 inline-flex min-h-12 items-center gap-2 rounded-xl bg-gold-400 px-6 text-lg font-bold text-royal-900 transition hover:bg-[#ffcd3c]"
        >
          Start <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

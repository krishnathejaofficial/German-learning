import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { SlideOf, Spoken } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { de } from '../../content/helpers.ts';
import { SlideFrame } from './SlideFrame.tsx';
import { Flag } from '../../components/ui/Flag.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { ListenAll } from '../../components/speech/ListenAll.tsx';
import { SpeakButton } from '../../components/speech/SpeakButton.tsx';
import { Speakable } from '../../components/speech/Speakable.tsx';
import { speak } from '../../services/speech/player.ts';

type Country = SlideOf<'country-explorer'>['items'][number];

/** "Ich komme aus ..." built from the selected country (derived sentence, see analysis doc). */
export function originSentence(c: Country): Spoken {
  const name = c.de.text.replace(/^die\s+/, '');
  return de(`Ich komme aus ${c.withArticle ? 'der ' : ''}${name}.`, { origin: 'added' });
}

export default function CountryExplorerSlide({ slide }: SlideProps<SlideOf<'country-explorer'>>) {
  const [selected, setSelected] = useState<Country>(slide.items[1] ?? slide.items[0]!);
  const [active, setActive] = useState(-1);
  const sentence = originSentence(selected);
  return (
    <SlideFrame
      slide={slide}
      actions={
        <ListenAll rows={slide.items.map((c) => [c.de, c.en, c.example])} onRow={setActive} />
      }
    >
      <div className="rounded-2xl border border-accent/60 bg-royal-900 p-5 text-ivory-50 shadow-[var(--shadow)] sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
          <RichText value={slide.pattern} />
        </p>
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-2 flex flex-wrap items-center gap-3"
          >
            <Flag code={selected.flag} className="h-9" />
            <p
              className="font-serif text-3xl font-bold text-ivory-50 sm:text-4xl"
              lang="de"
              aria-live="polite"
            >
              {sentence.text}
            </p>
            <SpeakButton item={sentence} tone="onDark" />
          </motion.div>
        </AnimatePresence>
        <p className="mt-2 text-sm text-ivory-50/80">
          Choose a country below to change the sentence.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {slide.items.map((c, i) => {
          const isSel = c.id === selected.id;
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={isSel}
                onClick={() => {
                  setSelected(c);
                  void speak(c.de, { key: `country:${c.id}` });
                }}
                className={`flex h-full w-full flex-col items-start gap-2 rounded-2xl border-2 bg-surface p-3 text-left transition ${
                  isSel
                    ? 'border-primary shadow-[var(--shadow)]'
                    : active === i
                      ? 'border-accent'
                      : 'border-line hover:border-line-strong'
                }`}
              >
                <Flag code={c.flag} className="h-8" />
                <span className="text-lg font-bold" lang="de">
                  {c.de.text}
                </span>
                <span className="text-sm text-muted" lang="en">
                  {c.en.text}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="rounded-2xl border border-line bg-surface p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">
          Example from the lesson
        </p>
        <p className="mt-1 flex items-center gap-2 text-xl font-bold">
          <Speakable item={selected.example} />
          <SpeakButton item={selected.example} size="sm" />
        </p>
      </div>
    </SlideFrame>
  );
}

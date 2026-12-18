import { useState } from 'react';
import { motion } from 'motion/react';
import type { Letter, SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { ListenAll } from '../../components/speech/ListenAll.tsx';
import { speak } from '../../services/speech/player.ts';

function LetterTile({ l, lit, onPick }: { l: Letter; lit: boolean; onPick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onPick}
      animate={lit ? { scale: 1.08 } : { scale: 1 }}
      aria-label={`${l.upper}: ${l.name}`}
      className={`flex w-full flex-col items-center rounded-2xl border-2 px-1 py-3 transition-colors ${
        lit
          ? 'border-primary bg-primary text-on-primary'
          : 'border-line bg-surface hover:border-line-strong'
      }`}
    >
      <span className="font-serif text-3xl font-bold" lang="de">
        {l.upper === l.lower ? l.lower : `${l.upper}${l.lower}`}
      </span>
      <span className={`text-sm font-bold ${lit ? '' : 'text-muted'}`} lang="de">
        {l.name}
      </span>
    </motion.button>
  );
}

export default function AlphabetSlide({ slide }: SlideProps<SlideOf<'alphabet-explorer'>>) {
  const [lit, setLit] = useState(-1);
  const all = [...slide.letters, ...slide.special];
  return (
    <SlideFrame
      slide={slide}
      actions={
        <ListenAll rows={all.map((l) => [l.audio])} onRow={setLit} label="Hear the alphabet" />
      }
    >
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-9" aria-label="Letters">
        {slide.letters.map((l, i) => (
          <li key={l.upper}>
            <LetterTile
              l={l}
              lit={lit === i}
              onPick={() => void speak(l.audio, { key: `letter:${l.upper}` })}
            />
          </li>
        ))}
      </ul>
      <section aria-labelledby="special-letters">
        <h3 id="special-letters" className="mb-2 text-lg font-semibold">
          Special letters
        </h3>
        <ul className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-9">
          {slide.special.map((l, i) => (
            <li key={l.lower}>
              <LetterTile
                l={l}
                lit={lit === slide.letters.length + i}
                onPick={() => void speak(l.audio, { key: `letter:${l.lower}` })}
              />
            </li>
          ))}
        </ul>
      </section>
    </SlideFrame>
  );
}

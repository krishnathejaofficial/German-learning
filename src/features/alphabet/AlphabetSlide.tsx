import type { Letter, SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';

function LetterTile({ l }: { l: Letter }) {
  return (
    <div className="flex w-full flex-col items-center rounded-2xl border-2 border-line bg-surface px-1 py-3">
      <span className="font-serif text-3xl font-bold" lang="de">
        {l.upper === l.lower ? l.lower : `${l.upper}${l.lower}`}
      </span>
      <span className="text-sm font-bold text-muted" lang="de">
        {l.name}
      </span>
    </div>
  );
}

export default function AlphabetSlide({ slide }: SlideProps<SlideOf<'alphabet-explorer'>>) {
  return (
    <SlideFrame slide={slide}>
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-9" aria-label="Letters">
        {slide.letters.map((l) => (
          <li key={l.upper}>
            <LetterTile l={l} />
          </li>
        ))}
      </ul>
      <section aria-labelledby="special-letters">
        <h3 id="special-letters" className="mb-2 text-lg font-semibold">
          Special letters
        </h3>
        <ul className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-9">
          {slide.special.map((l) => (
            <li key={l.lower}>
              <LetterTile l={l} />
            </li>
          ))}
        </ul>
      </section>
    </SlideFrame>
  );
}

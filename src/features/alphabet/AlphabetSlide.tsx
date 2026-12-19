import type { Letter, SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { KeyLegend } from '../../components/ui/ColourKey.tsx';

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

/** Vowels get a violet top edge and a small "vowel" label, so the class can spot them. */
function LetterTile({ l, special = false }: { l: Letter; special?: boolean }) {
  const vowel = VOWELS.has(l.lower);
  return (
    <div
      className={`flex w-full flex-col items-center rounded-2xl border-2 border-t-4 bg-surface px-1 py-3 ${
        special
          ? 'border-line border-t-ending'
          : vowel
            ? 'border-line border-t-ex'
            : 'border-line border-t-de'
      }`}
    >
      <span className="font-serif text-3xl font-extrabold text-de" lang="de">
        {l.upper === l.lower ? l.lower : `${l.upper}${l.lower}`}
      </span>
      <span className="text-sm font-bold text-ex" lang="de">
        {l.name}
      </span>
      <span className={`text-[0.65rem] font-bold uppercase text-muted ${vowel ? '' : 'invisible'}`}>
        vowel
      </span>
    </div>
  );
}

export default function AlphabetSlide({ slide }: SlideProps<SlideOf<'alphabet-explorer'>>) {
  return (
    <SlideFrame slide={slide}>
      <KeyLegend kinds={['de', 'ex']} labels={{ de: 'Letter', ex: 'Letter name' }} />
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
              <LetterTile l={l} special />
            </li>
          ))}
        </ul>
      </section>
    </SlideFrame>
  );
}

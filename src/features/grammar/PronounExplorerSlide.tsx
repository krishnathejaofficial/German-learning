import { useState } from 'react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { Check } from 'lucide-react';
import { QuickCheck } from '../exercises/QuickCheck.tsx';
import { KeyLegend } from '../../components/ui/ColourKey.tsx';
import { MarkedSentence, alternatives } from '../../components/ui/MarkedSentence.tsx';

/** Personal pronoun cards; selecting one shows its example sentence. */
export default function PronounExplorerSlide({
  slide,
  lesson,
}: SlideProps<SlideOf<'pronoun-explorer'>>) {
  const [sel, setSel] = useState(slide.items[0]?.id);
  const current = slide.items.find((p) => p.id === sel);
  return (
    <SlideFrame slide={slide}>
      <KeyLegend kinds={['pronoun', 'en', 'verb']} />
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9" aria-label="Pronouns">
        {slide.items.map((p) => {
          const on = p.id === sel;
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setSel(p.id)}
                className={`relative flex h-full w-full flex-col items-center gap-1 rounded-2xl border-2 px-2 py-3 text-center transition-colors ${
                  on
                    ? 'border-pronoun bg-pronoun-soft shadow-[var(--shadow)]'
                    : 'border-line bg-surface hover:border-pronoun'
                }`}
              >
                {on && (
                  <Check
                    className="absolute top-1.5 right-1.5 h-4 w-4 text-pronoun"
                    aria-hidden="true"
                  />
                )}
                <span lang="de" className="font-serif text-2xl font-extrabold text-pronoun">
                  {p.de.text}
                </span>
                <span lang="en" className="text-xs leading-tight font-medium text-en">
                  {p.en.text}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="min-h-24">
        {current && (
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-2xl border border-line border-l-4 border-l-pronoun bg-surface p-5">
            <span lang="de" className="font-serif text-4xl font-extrabold text-pronoun">
              {current.de.text}
            </span>
            <span lang="en" className="text-lg font-medium text-en">
              {current.en.text}
            </span>
            <p className="de-text basis-full font-medium">
              <MarkedSentence
                text={current.example.text}
                marks={[{ words: alternatives(current.de.text), kind: 'pronoun' }]}
              />
            </p>
          </div>
        )}
      </div>
      <QuickCheck items={slide.check} lessonId={lesson.id} />
    </SlideFrame>
  );
}

import { useState } from 'react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { QuickCheck } from '../exercises/QuickCheck.tsx';

/** Personal pronoun cards; selecting one shows its example sentence. */
export default function PronounExplorerSlide({
  slide,
  lesson,
}: SlideProps<SlideOf<'pronoun-explorer'>>) {
  const [sel, setSel] = useState(slide.items[0]?.id);
  const current = slide.items.find((p) => p.id === sel);
  return (
    <SlideFrame slide={slide}>
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9" aria-label="Pronouns">
        {slide.items.map((p) => {
          const on = p.id === sel;
          return (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setSel(p.id)}
                className={`flex h-full w-full flex-col items-center gap-1 rounded-2xl border-2 px-2 py-3 text-center transition-colors ${
                  on
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-line bg-surface hover:border-line-strong'
                }`}
              >
                <span lang="de" className="font-serif text-2xl font-bold">
                  {p.de.text}
                </span>
                <span lang="en" className={`text-xs leading-tight ${on ? '' : 'text-muted'}`}>
                  {p.en.text}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="min-h-24">
        {current && (
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-2xl border border-line bg-surface p-5">
            <span lang="de" className="font-serif text-4xl font-bold text-heading">
              {current.de.text}
            </span>
            <span lang="en" className="text-muted">
              {current.en.text}
            </span>
            <p className="de-text basis-full">
              <LangSpan item={current.example} />
            </p>
          </div>
        )}
      </div>
      <QuickCheck items={slide.check} lessonId={lesson.id} />
    </SlideFrame>
  );
}

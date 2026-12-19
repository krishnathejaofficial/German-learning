import { useMemo, useRef, useState } from 'react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { VocabRowView } from '../slides/VocabRowView.tsx';
import { GermanKeys } from '../../components/ui/GermanKeys.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { spell } from './letters.ts';

export default function SpellingToolSlide({ slide, lesson }: SlideProps<SlideOf<'spelling-tool'>>) {
  const alphabet = lesson.slides.find((s) => s.type === 'alphabet-explorer');
  const letters = useMemo(
    () => (alphabet ? [...alphabet.letters, ...alphabet.special] : []),
    [alphabet],
  );
  const [name, setName] = useState(slide.sampleName);
  const input = useRef<HTMLInputElement>(null);
  const chars = spell(name.slice(0, 40), letters);
  return (
    <SlideFrame slide={slide}>
      <div className="rounded-2xl border border-line bg-surface p-4">
        <p className="de-text text-de">
          <LangSpan item={slide.question.de} />
        </p>
        <p className="font-medium text-en" lang="en">
          {slide.question.en.text}
        </p>
      </div>

      <div
        className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:p-5"
        data-no-swipe
      >
        <label htmlFor="spell-name" className="font-bold">
          Your name
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <input
            id="spell-name"
            ref={input}
            value={name}
            maxLength={40}
            autoComplete="given-name"
            spellCheck={false}
            onChange={(e) => setName(e.target.value)}
            className="min-h-12 min-w-0 flex-1 rounded-xl border-2 border-line-strong bg-surface px-4 text-xl font-bold focus:border-primary focus:outline-none"
          />
          <GermanKeys inputRef={input} value={name} onChange={setName} />
        </div>
        <ol className="flex flex-wrap gap-2" aria-label="Spelling" lang="de">
          {chars.map((c, i) => {
            if (c.gap) return <li key={i} className="w-4" aria-hidden="true" />;
            return (
              <li
                key={i}
                className={`flex min-w-14 flex-col items-center rounded-xl border-2 px-2 py-2 ${
                  c.letter ? 'border-de bg-surface' : 'border-dashed border-line text-muted'
                }`}
              >
                <span className="font-serif text-2xl font-extrabold text-de">
                  {c.char.toUpperCase()}
                </span>
                <span className="text-sm font-bold text-ex">{c.letter ? c.letter.name : '?'}</span>
              </li>
            );
          })}
        </ol>
        {chars.some((c) => !c.gap && !c.letter) && (
          <p className="text-sm text-muted">
            Letters marked ? are not part of the German alphabet and are skipped.
          </p>
        )}
      </div>

      {slide.related && (
        <section aria-label="Useful phrases">
          <h3 className="mb-2 text-lg font-semibold">Useful phrases</h3>
          <ul className="grid gap-2">
            {slide.related.map((r) => (
              <VocabRowView key={r.id} row={r} />
            ))}
          </ul>
        </section>
      )}
    </SlideFrame>
  );
}

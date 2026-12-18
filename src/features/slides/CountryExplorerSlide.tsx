import { useState } from 'react';
import { Check } from 'lucide-react';
import type { SlideOf, LangText } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { de } from '../../content/helpers.ts';
import { SlideFrame } from './SlideFrame.tsx';
import { YourTurn } from './YourTurn.tsx';
import { Flag } from '../../components/ui/Flag.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';

type Country = SlideOf<'country-explorer'>['items'][number];

/** "Ich komme aus ..." built from the selected country (derived sentence, see analysis doc). */
export function originSentence(c: Country): LangText {
  const name = c.de.text.replace(/^die\s+/, '');
  return de(`Ich komme aus ${c.withArticle ? 'der ' : ''}${name}.`, { origin: 'added' });
}

export default function CountryExplorerSlide({ slide }: SlideProps<SlideOf<'country-explorer'>>) {
  const [selected, setSelected] = useState<Country | null>(null);
  return (
    <SlideFrame slide={slide}>
      <div className="hidden grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)_minmax(0,1.4fr)] gap-3 px-4 text-xs font-bold uppercase tracking-wide text-muted md:grid">
        <span>German</span>
        <span>English</span>
        <span>Example</span>
      </div>
      <ul className="grid gap-2" aria-label="Countries">
        {slide.items.map((c) => (
          <li
            key={c.id}
            className="grid gap-2 rounded-2xl border border-line bg-surface p-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)_minmax(0,1.4fr)] md:items-center md:gap-3"
          >
            <p className="flex items-center gap-3">
              <Flag code={c.flag} className="h-7 shrink-0" />
              <LangSpan item={c.de} className="de-text" />
            </p>
            <p className="text-lg" lang="en">
              {c.en.text}
            </p>
            <p className="text-lg font-bold">
              <LangSpan item={c.example} />
            </p>
          </li>
        ))}
      </ul>

      <YourTurn
        title="Where do you come from?"
        steps={['Tap your country.', 'Read the sentence aloud.']}
        result={
          selected ? (
            <>
              <p className="font-serif text-2xl font-bold sm:text-3xl">
                <LangSpan item={originSentence(selected)} />
              </p>
              <p className="text-ivory-50/80" lang="en">
                I come from {selected.en.text}.
              </p>
            </>
          ) : (
            <p className="text-lg">
              <span className="font-bold">
                <RichText value={slide.pattern} />
              </span>{' '}
              <span className="text-ivory-50/80">(I come from …)</span>
            </p>
          )
        }
      >
        <ul className="flex flex-wrap gap-2" aria-label="Choose a country">
          {slide.items.map((c) => {
            const on = selected?.id === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelected(c)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-3 font-bold transition ${
                    on
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-line-strong bg-surface hover:border-primary'
                  }`}
                >
                  {on ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Flag code={c.flag} className="h-4" />
                  )}
                  <span lang="de">{c.de.text}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </YourTurn>
    </SlideFrame>
  );
}

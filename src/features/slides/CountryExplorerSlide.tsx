import { useState } from 'react';
import { Check, List, SpellCheck } from 'lucide-react';
import type { SlideOf, LangText } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { de } from '../../content/helpers.ts';
import { SlideFrame } from './SlideFrame.tsx';
import { YourTurn } from './YourTurn.tsx';
import { TriRow } from './VocabRowView.tsx';
import { TestBar, useTestMode } from './TestMode.tsx';
import { Segmented } from '../../components/ui/Tabs.tsx';
import { Flag } from '../../components/ui/Flag.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { ColumnHeads } from '../../components/ui/ColourKey.tsx';

const GRID = 'md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.8fr)_minmax(0,1.4fr)]';

type Country = SlideOf<'country-explorer'>['items'][number];

/** "Ich komme aus ..." built from the selected country (derived sentence, see analysis doc). */
export function originSentence(c: Country): LangText {
  const name = c.de.text.replace(/^die\s+/, '');
  return de(`Ich komme aus ${c.withArticle ? 'der ' : ''}${name}.`, { origin: 'added' });
}

export default function CountryExplorerSlide({ slide }: SlideProps<SlideOf<'country-explorer'>>) {
  const [selected, setSelected] = useState<Country | null>(null);
  const [mode, setMode] = useState<'list' | 'test'>('list');
  const test = useTestMode(slide.items.map((c) => c.id));
  return (
    <SlideFrame
      slide={slide}
      actions={
        <Segmented<'list' | 'test'>
          label="Practice mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'list', label: 'List', icon: List },
            { value: 'test', label: 'Test', icon: SpellCheck },
          ]}
        />
      }
    >
      {mode === 'test' && <TestBar test={test} total={slide.items.length} />}
      <ColumnHeads grid={GRID} />
      <ul className="grid gap-2" aria-label="Countries">
        {slide.items.map((c) => (
          <TriRow
            key={c.id}
            grid={GRID}
            hide={mode === 'test' && test.isHidden(c.id) ? test.hide : undefined}
            onReveal={() => test.reveal(c.id)}
            de={
              <p className="flex items-center gap-3">
                <Flag code={c.flag} className="h-7 shrink-0" />
                <LangSpan item={c.de} className="de-text text-de" />
              </p>
            }
            en={
              <p className="text-lg font-bold text-en" lang="en">
                {c.en.text}
              </p>
            }
            ex={
              <p className="text-lg font-bold text-ex">
                <LangSpan item={c.example} />
              </p>
            }
          />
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

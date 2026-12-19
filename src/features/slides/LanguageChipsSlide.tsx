import '@fontsource/noto-sans-devanagari/400.css';
import '@fontsource/noto-sans-telugu/400.css';
import '@fontsource/noto-sans-arabic/400.css';
import { useState } from 'react';
import { Check, List, RotateCcw, SpellCheck } from 'lucide-react';
import type { SlideOf, LangText } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { de } from '../../content/helpers.ts';
import { SlideFrame } from './SlideFrame.tsx';
import { TriRow, VOCAB_GRID, VocabRowView } from './VocabRowView.tsx';
import { TestBar, useTestMode } from './TestMode.tsx';
import { Segmented } from '../../components/ui/Tabs.tsx';
import { ColumnHeads } from '../../components/ui/ColourKey.tsx';
import { YourTurn } from './YourTurn.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';

const MAX = 3;
const NATIVE_FONT: Record<string, string> = {
  hi: "'Noto Sans Devanagari', sans-serif",
  te: "'Noto Sans Telugu', sans-serif",
  ar: "'Noto Sans Arabic', sans-serif",
};

/** "A, B und C" (or "A, B and C") from a list of names. */
function joinNames(names: string[], joiner: string): string {
  return names.length === 1
    ? names[0]!
    : `${names.slice(0, -1).join(', ')} ${joiner} ${names[names.length - 1]}`;
}

/** "Ich spreche A, B und C." from the chosen languages (derived sentence, see analysis doc). */
export function languageSentence(
  start: LangText,
  joiner: LangText,
  names: string[],
): LangText | null {
  if (!names.length) return null;
  return de(`${start.text} ${joinNames(names, joiner.text)}.`, { origin: 'added' });
}

type Lang = SlideOf<'language-chips'>['items'][number];

function Native({ l, className = '' }: { l: Lang; className?: string }) {
  if (!l.native) return null;
  return (
    <span
      lang={l.native.lang}
      dir={l.native.dir ?? 'ltr'}
      style={{ fontFamily: NATIVE_FONT[l.native.lang] }}
      className={`font-normal ${className}`}
    >
      {l.native.text}
    </span>
  );
}

export default function LanguageChipsSlide({ slide }: SlideProps<SlideOf<'language-chips'>>) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [mode, setMode] = useState<'list' | 'test'>('list');
  const test = useTestMode([
    ...slide.items.map((l) => l.id),
    ...(slide.related ?? []).map((r) => r.id),
  ]);
  const picked = chosen.map((id) => slide.items.find((l) => l.id === id)!);
  const sentence = languageSentence(
    slide.sentenceStart,
    slide.joiner,
    picked.map((l) => l.de.text),
  );

  const toggle = (id: string) => {
    setChosen((c) =>
      c.includes(id)
        ? c.filter((x) => x !== id)
        : c.length >= MAX
          ? [...c.slice(1), id]
          : [...c, id],
    );
  };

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
      {mode === 'test' && (
        <TestBar test={test} total={slide.items.length + (slide.related?.length ?? 0)} />
      )}
      <ColumnHeads grid={VOCAB_GRID} />
      <ul className="grid gap-2" aria-label="Languages">
        {slide.items.map((l) => (
          <TriRow
            key={l.id}
            hide={mode === 'test' && test.isHidden(l.id) ? test.hide : undefined}
            onReveal={() => test.reveal(l.id)}
            de={
              <p className="flex flex-wrap items-baseline gap-x-3">
                <LangSpan item={l.de} className="de-text text-de" />
                <Native l={l} className="text-lg text-fg" />
              </p>
            }
            en={
              <p className="text-lg font-bold text-en" lang="en">
                {l.en.text}
              </p>
            }
            ex={
              <p className="text-lg font-bold text-ex">
                <LangSpan item={l.example} />
              </p>
            }
          />
        ))}
        {slide.related?.map((r) => (
          <VocabRowView
            key={r.id}
            row={r}
            hide={mode === 'test' && test.isHidden(r.id) ? test.hide : undefined}
            onReveal={() => test.reveal(r.id)}
          />
        ))}
      </ul>

      <YourTurn
        title="Which languages do you speak?"
        steps={['Tap the languages you speak (one, two or three).', 'Read your sentence aloud.']}
        result={
          sentence ? (
            <div className="flex flex-wrap items-start gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-serif text-2xl font-bold sm:text-3xl">
                  <LangSpan item={sentence} />
                </p>
                <p className="text-ivory-50/80" lang="en">
                  I speak{' '}
                  {joinNames(
                    picked.map((l) => l.en.text),
                    'and',
                  )}
                  .
                </p>
              </div>
              <button
                type="button"
                onClick={() => setChosen([])}
                className="inline-flex min-h-11 items-center gap-1 rounded-lg px-3 text-sm font-bold text-ivory-50 hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start again
              </button>
            </div>
          ) : (
            <p className="text-lg">
              <span lang="de" className="font-bold">
                {slide.sentenceStart.text} …
              </span>{' '}
              <span className="text-ivory-50/80">(I speak …)</span>
            </p>
          )
        }
      >
        <ul className="flex flex-wrap gap-2" aria-label="Choose languages">
          {slide.items.map((l) => {
            const on = chosen.includes(l.id);
            return (
              <li key={l.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(l.id)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 font-bold transition ${
                    on
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-line-strong bg-surface hover:border-primary'
                  }`}
                >
                  {on && <Check className="h-4 w-4" aria-hidden="true" />}
                  <span lang="de">{l.de.text}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </YourTurn>
    </SlideFrame>
  );
}

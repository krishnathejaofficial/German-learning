import '@fontsource/noto-sans-devanagari/400.css';
import '@fontsource/noto-sans-telugu/400.css';
import '@fontsource/noto-sans-arabic/400.css';
import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import type { SlideOf, Spoken } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { de } from '../../content/helpers.ts';
import { SlideFrame } from './SlideFrame.tsx';
import { VocabRowView } from './VocabRowView.tsx';
import { ListenAll } from '../../components/speech/ListenAll.tsx';
import { SpeakButton } from '../../components/speech/SpeakButton.tsx';
import { Speakable } from '../../components/speech/Speakable.tsx';
import { speak } from '../../services/speech/player.ts';

const MAX = 3;
const NATIVE_FONT: Record<string, string> = {
  hi: "'Noto Sans Devanagari', sans-serif",
  te: "'Noto Sans Telugu', sans-serif",
  ar: "'Noto Sans Arabic', sans-serif",
};

/** "Ich spreche A, B und C." from the chosen languages (derived sentence, see analysis doc). */
export function languageSentence(start: Spoken, joiner: Spoken, names: string[]): Spoken | null {
  if (!names.length) return null;
  const list =
    names.length === 1
      ? names[0]!
      : `${names.slice(0, -1).join(', ')} ${joiner.text} ${names[names.length - 1]}`;
  return de(`${start.text} ${list}.`, { origin: 'added' });
}

export default function LanguageChipsSlide({ slide }: SlideProps<SlideOf<'language-chips'>>) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [active, setActive] = useState(-1);
  const names = chosen.map((id) => slide.items.find((l) => l.id === id)!.de.text);
  const sentence = languageSentence(slide.sentenceStart, slide.joiner, names);

  const toggle = (id: string, item: Spoken) => {
    setChosen((c) =>
      c.includes(id)
        ? c.filter((x) => x !== id)
        : c.length >= MAX
          ? [...c.slice(1), id]
          : [...c, id],
    );
    void speak(item, { key: `lang:${id}` });
  };

  return (
    <SlideFrame
      slide={slide}
      actions={
        <ListenAll rows={slide.items.map((l) => [l.de, l.en, l.example])} onRow={setActive} />
      }
    >
      <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
        <ul className="flex flex-wrap gap-2" aria-label="Languages">
          {slide.items.map((l) => {
            const on = chosen.includes(l.id);
            return (
              <li key={l.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(l.id, l.de)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 font-bold transition ${
                    on
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-line-strong bg-surface hover:border-primary'
                  }`}
                >
                  {on && <Check className="h-4 w-4" aria-hidden="true" />}
                  <span lang="de">{l.de.text}</span>
                  {l.native && (
                    <span
                      lang={l.native.lang}
                      dir={l.native.dir ?? 'ltr'}
                      style={{ fontFamily: NATIVE_FONT[l.native.lang] }}
                      className={`text-base font-normal ${on ? 'text-on-primary' : 'text-muted'}`}
                    >
                      {l.native.text}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <div
          className="mt-4 flex min-h-16 flex-wrap items-center gap-3 rounded-xl bg-surface-2 p-4"
          aria-live="polite"
        >
          {sentence ? (
            <>
              <p className="font-serif text-2xl font-bold sm:text-3xl">
                <Speakable item={sentence} />
              </p>
              <SpeakButton item={sentence} />
              <button
                type="button"
                onClick={() => setChosen([])}
                className="ml-auto inline-flex min-h-10 items-center gap-1 rounded-lg px-2 text-sm font-bold text-muted hover:text-fg"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Clear
              </button>
            </>
          ) : (
            <p className="text-muted">
              <span lang="de" className="font-bold text-fg">
                {slide.sentenceStart.text} …
              </span>{' '}
              Choose up to three languages.
            </p>
          )}
        </div>
      </div>

      <ul className="grid gap-2 sm:grid-cols-2">
        {slide.items.map((l, i) => (
          <li
            key={l.id}
            className={`flex items-center gap-3 rounded-2xl border bg-surface p-3 ${active === i ? 'border-accent' : 'border-line'}`}
          >
            <SpeakButton item={l.de} size="sm" showSlow={false} />
            <div className="min-w-0 flex-1">
              <p className="font-bold">
                <Speakable item={l.de} />{' '}
                <span className="font-normal text-muted" lang="en">
                  · {l.en.text}
                </span>
              </p>
              <p className="flex items-center gap-1 text-sm">
                <Speakable item={l.example} />
              </p>
            </div>
            <SpeakButton item={l.example} size="sm" showSlow={false} />
          </li>
        ))}
      </ul>

      {slide.related && (
        <section aria-label="Related words">
          <h3 className="mb-2 text-lg font-semibold">Related words</h3>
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

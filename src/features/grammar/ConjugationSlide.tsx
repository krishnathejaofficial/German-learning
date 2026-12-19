import { useState } from 'react';
import { CircleCheck, CircleX, EyeOff, Shuffle, Table2 } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { Segmented } from '../../components/ui/Tabs.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { Badge } from '../../components/ui/Badge.tsx';
import { checkAnswer } from '../../utils/answer.ts';
import { useProgress } from '../../store/progress.ts';
import { QuickCheck } from '../exercises/QuickCheck.tsx';
import { VerbForm } from './VerbForm.tsx';
import { KeyChip } from '../../components/ui/ColourKey.tsx';
import { MarkedSentence, alternatives } from '../../components/ui/MarkedSentence.tsx';

type Mode = 'table' | 'recall';

/** Conjugation table with a stem/ending split and a "cover and recall" mode. */
export default function ConjugationSlide({ slide, lesson }: SlideProps<SlideOf<'conjugation'>>) {
  const [mode, setMode] = useState<Mode>('table');
  const [split, setSplit] = useState(true);
  const stemChange = slide.rows.some((r) => r.stemChange);
  return (
    <SlideFrame
      slide={slide}
      actions={
        <Segmented<Mode>
          label="View"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'table', label: 'Table', icon: Table2 },
            { value: 'recall', label: 'Cover and recall', icon: EyeOff },
          ]}
        />
      }
    >
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-lg">
          <LangSpan item={slide.verb} className="font-serif text-3xl font-extrabold text-ending" />{' '}
          <span className="font-medium text-en">
            (<LangSpan item={slide.meaning} />)
          </span>
        </p>
        {slide.irregular ? (
          <Badge tone="gold">{stemChange ? 'Irregular: stem change' : 'Irregular verb'}</Badge>
        ) : (
          <Badge tone="neutral">Regular verb</Badge>
        )}
      </div>

      {mode === 'table' ? (
        <>
          <label className="flex min-h-11 items-center gap-2 self-start text-sm font-bold">
            <input
              type="checkbox"
              checked={split}
              onChange={(e) => setSplit(e.target.checked)}
              className="h-5 w-5 accent-[var(--primary)]"
            />
            Show stem and ending
          </label>
          <div className="overflow-hidden rounded-2xl border border-line">
            <table className="w-full border-collapse text-left">
              <thead className="bg-surface">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    <KeyChip kind="pronoun" />
                  </th>
                  <th scope="col" className="px-4 py-3" lang="de">
                    <KeyChip kind="verb" label={`Verb: ${slide.verb.text}`} />
                  </th>
                  <th scope="col" className="px-4 py-3">
                    <KeyChip kind="ex" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {slide.rows.map((r, i) => (
                  <tr key={i} className="border-t-2 border-surface">
                    <th
                      scope="row"
                      className="bg-pronoun-soft px-4 py-3 text-lg font-bold text-pronoun"
                      lang="de"
                    >
                      {r.pronoun.text}
                    </th>
                    <td className="bg-ending-soft px-4 py-3 text-xl">
                      <VerbForm
                        stem={r.stem}
                        ending={r.ending}
                        split={split}
                        stemChange={Boolean(r.stemChange)}
                      />
                      {r.stemChange && split && (
                        <span className="ml-2 align-middle text-xs font-bold text-muted">
                          stem change
                        </span>
                      )}
                    </td>
                    <td className="bg-ex-soft px-4 py-3 text-lg">
                      <MarkedSentence
                        text={r.example.text}
                        marks={[
                          { words: alternatives(r.pronoun.text), kind: 'pronoun' },
                          { words: [r.form.text], kind: 'verb' },
                        ]}
                      />
                      {r.exampleEn && (
                        <span className="block text-sm text-en">
                          <LangSpan item={r.exampleEn} />
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <Recall slide={slide} lessonId={lesson.id} />
      )}

      {slide.pattern && (
        <p className="rounded-xl bg-surface-2 p-4">
          <RichText value={slide.pattern} highlight />
        </p>
      )}
      <QuickCheck items={slide.check} lessonId={lesson.id} />
    </SlideFrame>
  );
}

function Recall({ slide, lessonId }: { slide: SlideOf<'conjugation'>; lessonId: string }) {
  const [values, setValues] = useState<string[]>(() => slide.rows.map(() => ''));
  const [checked, setChecked] = useState(false);
  const [round, setRound] = useState(0);
  const record = useProgress((s) => s.recordCheck);
  const verdicts = slide.rows.map((r, i) => checkAnswer(values[i] ?? '', [r.form.text]));
  const score = verdicts.filter((v) => v.verdict === 'correct').length;

  return (
    <div
      className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:p-5"
      data-no-swipe
    >
      <p className="text-sm text-muted">Write the six forms from memory, then check.</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {slide.rows.map((r, i) => {
          const v = verdicts[i]!;
          return (
            <li key={`${round}-${i}`} className="flex items-center gap-2">
              <span lang="de" className="w-28 shrink-0 font-bold text-pronoun">
                {r.pronoun.text}
              </span>
              <input
                aria-label={`${slide.verb.text}, ${r.pronoun.text}`}
                lang="de"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                value={values[i]}
                onChange={(e) => {
                  setChecked(false);
                  setValues((vs) => vs.map((x, j) => (j === i ? e.target.value : x)));
                }}
                className={`min-h-11 w-full min-w-0 rounded-lg border-2 bg-surface px-3 font-bold focus:border-primary focus:outline-none ${
                  checked
                    ? v.verdict === 'correct'
                      ? 'border-success'
                      : 'border-danger'
                    : 'border-line-strong'
                }`}
              />
              {checked &&
                (v.verdict === 'correct' ? (
                  <CircleCheck className="h-5 w-5 shrink-0 text-success" aria-label="Correct" />
                ) : (
                  <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-danger">
                    <CircleX className="h-5 w-5" aria-hidden="true" />
                    <span lang="de">{r.form.text}</span>
                  </span>
                ))}
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          onClick={() => {
            setChecked(true);
            slide.rows.forEach((_r, i) =>
              record(lessonId, `recall-${slide.id}-${i}`, verdicts[i]!.verdict === 'correct'),
            );
          }}
        >
          Check
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setValues(slide.rows.map(() => ''));
            setChecked(false);
            setRound((x) => x + 1);
          }}
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" /> Start again
        </Button>
        {checked && (
          <p className="text-sm font-bold" aria-live="polite">
            {score} of {slide.rows.length} correct
          </p>
        )}
      </div>
    </div>
  );
}

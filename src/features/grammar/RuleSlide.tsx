import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CircleCheck, CircleX, Cog } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { checkAnswer } from '../../utils/answer.ts';
import { QuickCheck } from '../exercises/QuickCheck.tsx';
import { VerbForm } from './VerbForm.tsx';

type Machine = NonNullable<SlideOf<'rule'>['verbMachine']>;

/** A grammar rule: points, examples and an optional regular-verb "verb machine". */
export default function RuleSlide({ slide, lesson }: SlideProps<SlideOf<'rule'>>) {
  return (
    <SlideFrame slide={slide}>
      <ul className="flex flex-col gap-2">
        {slide.points.map((p, i) => (
          <li key={i} className="flex gap-3 rounded-xl border border-line bg-surface p-4 text-lg">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <RichText value={p} highlight />
          </li>
        ))}
      </ul>
      {slide.examples.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="Examples">
          {slide.examples.map((e, i) => (
            <li
              key={i}
              className="rounded-full border border-de bg-de-soft px-4 py-2 font-bold text-de"
            >
              <LangSpan item={e.de} />
              {e.en && (
                <span className="ml-2 font-normal text-fg">
                  <LangSpan item={e.en} />
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
      {slide.verbMachine && <VerbMachine machine={slide.verbMachine} />}
      <QuickCheck items={slide.check} lessonId={lesson.id} />
    </SlideFrame>
  );
}

function VerbMachine({ machine }: { machine: Machine }) {
  const [verbIdx, setVerbIdx] = useState(0);
  const [test, setTest] = useState(false);
  const [values, setValues] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const verb = machine.verbs[verbIdx]!;
  const stem = verb.infinitive.text.replace(/en$/, '');
  const forms = machine.endings.map((e) => stem + e.ending);

  const pick = (i: number) => {
    setVerbIdx(i);
    setValues([]);
    setChecked(false);
  };

  return (
    <section
      aria-label="Verb machine"
      className="flex flex-col gap-4 rounded-2xl border border-accent/60 bg-surface p-4 sm:p-5"
      data-no-swipe
    >
      <h3 className="flex items-center gap-2 text-lg font-semibold">
        <Cog className="h-5 w-5 text-primary" aria-hidden="true" /> Verb machine
        <span className="text-sm font-normal text-muted">(regular verbs only)</span>
      </h3>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Choose a verb">
        {machine.verbs.map((v, i) => (
          <button
            key={v.infinitive.text}
            type="button"
            role="radio"
            aria-checked={i === verbIdx}
            onClick={() => pick(i)}
            className={`min-h-11 rounded-full border-2 px-4 font-bold transition-colors ${
              i === verbIdx
                ? 'border-primary bg-primary text-on-primary'
                : 'border-line-strong bg-surface hover:border-primary'
            }`}
          >
            <span lang="de">{v.infinitive.text}</span>{' '}
            <span className={`text-sm font-normal ${i === verbIdx ? '' : 'text-muted'}`}>
              ({v.meaning.text})
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={verb.infinitive.text}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="flex flex-wrap items-center gap-2 text-xl"
        >
          <span lang="de" className="font-bold text-de">
            {verb.infinitive.text}
          </span>
          <ArrowRight className="h-5 w-5 text-muted" aria-hidden="true" />
          <span lang="de" className="rounded bg-ending-soft px-1.5 font-extrabold text-ending">
            {stem}-
          </span>
          <span className="text-sm text-muted">remove -en, then add the ending</span>
        </motion.p>
      </AnimatePresence>

      <label className="flex min-h-11 items-center gap-2 self-start text-sm font-bold">
        <input
          type="checkbox"
          checked={test}
          onChange={(e) => {
            setTest(e.target.checked);
            setChecked(false);
          }}
          className="h-5 w-5 accent-[var(--primary)]"
        />
        Test yourself
      </label>

      <ul className="grid gap-2 sm:grid-cols-2">
        {machine.endings.map((e, i) => {
          const ok = checkAnswer(values[i] ?? '', [forms[i]!]).verdict === 'correct';
          return (
            <motion.li
              key={`${verb.infinitive.text}-${i}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex min-h-12 items-center gap-3 rounded-xl bg-surface-2 px-3"
            >
              <span lang="de" className="w-28 shrink-0 font-bold text-pronoun">
                {e.pronoun.text}
              </span>
              {test ? (
                <>
                  <input
                    aria-label={`${verb.infinitive.text}, ${e.pronoun.text}`}
                    lang="de"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    value={values[i] ?? ''}
                    onChange={(ev) => {
                      setChecked(false);
                      const next = [...values];
                      next[i] = ev.target.value;
                      setValues(next);
                    }}
                    className={`min-h-10 w-full min-w-0 rounded-lg border-2 bg-surface px-3 font-bold focus:border-primary focus:outline-none ${
                      checked ? (ok ? 'border-success' : 'border-danger') : 'border-line-strong'
                    }`}
                  />
                  {checked &&
                    (ok ? (
                      <CircleCheck className="h-5 w-5 shrink-0 text-success" aria-label="Correct" />
                    ) : (
                      <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-danger">
                        <CircleX className="h-5 w-5" aria-hidden="true" />
                        <span lang="de">{forms[i]}</span>
                      </span>
                    ))}
                </>
              ) : (
                <span className="text-xl">
                  <VerbForm stem={stem} ending={e.ending} />
                </span>
              )}
            </motion.li>
          );
        })}
      </ul>
      {test && (
        <Button size="sm" className="self-start" onClick={() => setChecked(true)}>
          Check
        </Button>
      )}
    </section>
  );
}

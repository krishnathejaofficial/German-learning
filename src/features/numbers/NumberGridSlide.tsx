import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown01,
  ArrowUp01,
  CircleCheck,
  CircleX,
  Grid3x3,
  Headphones,
  Play,
  Repeat,
  Shuffle,
  Sparkles,
  Square,
} from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { Segmented } from '../../components/ui/Tabs.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { SpeakButton } from '../../components/speech/SpeakButton.tsx';
import { playSequence, speak, stopSpeech, useIsSpeaking } from '../../services/speech/player.ts';
import { usePrimaryAudio } from '../lesson-player/primaryAudio.tsx';
import { useProgress } from '../../store/progress.ts';
import { shuffle } from '../../utils/format.ts';

type Item = SlideOf<'number-grid'>['items'][number];
type Mode = 'explore' | 'count' | 'quiz';

export default function NumberGridSlide({ slide, lesson }: SlideProps<SlideOf<'number-grid'>>) {
  const [mode, setMode] = useState<Mode>('explore');
  return (
    <SlideFrame
      slide={slide}
      actions={
        <Segmented<Mode>
          label="Numbers mode"
          value={mode}
          onChange={(m) => {
            stopSpeech();
            setMode(m);
          }}
          options={[
            { value: 'explore', label: 'Explore', icon: Grid3x3 },
            { value: 'count', label: 'Count along', icon: Repeat },
            { value: 'quiz', label: 'Quiz', icon: Headphones },
          ]}
        />
      }
    >
      {mode === 'explore' && <Explore items={slide.items} />}
      {mode === 'count' && <CountAlong items={slide.items} />}
      {mode === 'quiz' && <Quiz items={slide.items} lessonId={lesson.id} />}
    </SlideFrame>
  );
}

function Grid({
  items,
  highlight,
  selected,
  onPick,
}: {
  items: Item[];
  highlight?: number;
  selected?: number;
  onPick: (it: Item) => void;
}) {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-7">
      {items.map((it) => {
        const lit = highlight === it.value;
        const sel = selected === it.value;
        return (
          <li key={it.value}>
            <motion.button
              type="button"
              onClick={() => onPick(it)}
              animate={lit ? { scale: 1.06 } : { scale: 1 }}
              aria-label={`${it.value}: ${it.de.text}${it.irregular ? ', irregular' : ''}`}
              aria-pressed={sel}
              className={`relative flex w-full flex-col items-center gap-0.5 rounded-2xl border-2 px-2 py-3 transition-colors ${
                lit
                  ? 'border-primary bg-primary text-on-primary'
                  : sel
                    ? 'border-primary bg-primary-soft text-on-primary-soft'
                    : it.irregular
                      ? 'border-accent bg-accent-soft text-on-accent-soft'
                      : 'border-line bg-surface hover:border-line-strong'
              }`}
            >
              {it.irregular && (
                <Sparkles className="absolute right-1.5 top-1.5 h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="font-serif text-3xl font-bold">{it.value}</span>
              <span lang="de" className="text-sm font-bold">
                {it.de.text}
              </span>
            </motion.button>
          </li>
        );
      })}
    </ul>
  );
}

function Explore({ items }: { items: Item[] }) {
  const [sel, setSel] = useState<Item | null>(null);
  return (
    <div className="flex flex-col gap-4">
      <p className="flex items-center gap-2 text-sm text-muted">
        <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" /> Tap a number to hear it.
        Gold tiles are irregular forms worth a second look.
      </p>
      <Grid
        items={items}
        selected={sel?.value}
        onPick={(it) => {
          setSel(it);
          void speak(it.de, { key: `num:${it.value}` });
        }}
      />
      <div aria-live="polite" className="min-h-20">
        {sel && (
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-4">
            <span className="font-serif text-4xl font-bold text-heading">{sel.value}</span>
            <span lang="de" className="de-text">
              {sel.de.text}
            </span>
            <SpeakButton item={sel.de} />
            {sel.irregular && (
              <p className="basis-full rounded-xl bg-accent-soft p-3 text-on-accent-soft">
                <RichText value={sel.irregular.note} />
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function CountAlong({ items }: { items: Item[] }) {
  const [current, setCurrent] = useState<number | undefined>();
  const [order, setOrder] = useState<Item[]>(items);
  const key = 'count-along';
  const playing = useIsSpeaking(key);
  const run = (seq: Item[]) => {
    setOrder(seq);
    void playSequence(
      seq.map((s) => [s.de]),
      { key, rowGap: 450, onRow: (i) => setCurrent(i >= 0 ? seq[i]!.value : undefined) },
    );
  };
  usePrimaryAudio(() => (playing ? stopSpeech() : run(items)));
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="soft" size="sm" onClick={() => run(items)}>
          <ArrowUp01 className="h-4 w-4" aria-hidden="true" /> Forwards
        </Button>
        <Button variant="soft" size="sm" onClick={() => run([...items].reverse())}>
          <ArrowDown01 className="h-4 w-4" aria-hidden="true" /> Backwards
        </Button>
        <Button variant="soft" size="sm" onClick={() => run(shuffle(items))}>
          <Shuffle className="h-4 w-4" aria-hidden="true" /> Random
        </Button>
        {playing && (
          <Button size="sm" onClick={stopSpeech}>
            <Square className="h-4 w-4" aria-hidden="true" /> Stop
          </Button>
        )}
        <p className="text-sm text-muted">Say each number aloud with the voice.</p>
      </div>
      <Grid
        items={playing ? order : items}
        highlight={current}
        onPick={(it) => void speak(it.de, { key: `num:${it.value}` })}
      />
    </div>
  );
}

const ROUND = 5;

function Quiz({ items, lessonId }: { items: Item[]; lessonId: string }) {
  const record = useProgress((s) => s.recordCheck);
  const newRound = () => shuffle(items).slice(0, ROUND);
  const [round, setRound] = useState<Item[]>(newRound);
  const [q, setQ] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [options, setOptions] = useState<number[]>(() => makeOptions(round[0]!.value, items));
  const target = round[q];
  const done = q >= ROUND;

  function makeOptions(answer: number, pool: Item[]) {
    const others = shuffle(pool.map((p) => p.value).filter((v) => v !== answer)).slice(0, 3);
    return shuffle([answer, ...others]);
  }

  usePrimaryAudio(() => target && void speak(target.de, { key: 'quiz' }));

  const pick = (v: number) => {
    if (picked !== null || !target) return;
    setPicked(v);
    const ok = v === target.value;
    if (ok) setScore((s) => s + 1);
    record(lessonId, `numbers-quiz-${target.value}`, ok);
  };
  const next = () => {
    const n = q + 1;
    setQ(n);
    setPicked(null);
    if (n < ROUND) setOptions(makeOptions(round[n]!.value, items));
  };
  const restart = () => {
    const r = newRound();
    setRound(r);
    setQ(0);
    setScore(0);
    setPicked(null);
    setOptions(makeOptions(r[0]!.value, items));
  };

  if (done) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface p-8 text-center">
        <CircleCheck className="h-10 w-10 text-success" aria-hidden="true" />
        <p className="text-2xl font-bold">
          {score} of {ROUND} correct
        </p>
        <p className="text-muted">
          {score === ROUND
            ? 'Perfect listening.'
            : 'Play another round to practise the ones you missed.'}
        </p>
        <Button onClick={restart}>
          <Repeat className="h-4 w-4" aria-hidden="true" /> New round
        </Button>
      </div>
    );
  }

  const correct = picked !== null && picked === target!.value;
  return (
    <div className="flex flex-col items-center gap-5 rounded-2xl border border-line bg-surface p-6">
      <p className="text-sm font-bold text-muted">
        Question {q + 1} of {ROUND} · Score {score}
      </p>
      <p className="text-lg font-bold">Listen, then pick the number you hear.</p>
      <div className="flex items-center gap-2">
        <Button size="lg" onClick={() => void speak(target!.de, { key: 'quiz' })}>
          <Play className="h-5 w-5" aria-hidden="true" /> Play
        </Button>
        <Button
          variant="secondary"
          onClick={() => void speak(target!.de, { key: 'quiz-slow', slow: true })}
        >
          Slowly
        </Button>
      </div>
      <ul className="grid w-full max-w-md grid-cols-2 gap-3 sm:grid-cols-4">
        {options.map((v) => {
          const isPicked = picked === v;
          const isAnswer = picked !== null && v === target!.value;
          return (
            <li key={v}>
              <button
                type="button"
                onClick={() => pick(v)}
                disabled={picked !== null}
                className={`flex h-16 w-full items-center justify-center gap-1 rounded-2xl border-2 font-serif text-3xl font-bold transition ${
                  isAnswer
                    ? 'border-success bg-success-soft text-success'
                    : isPicked
                      ? 'border-danger bg-danger-soft text-danger'
                      : 'border-line-strong bg-surface hover:border-primary'
                }`}
              >
                {isAnswer && <CircleCheck className="h-5 w-5" aria-hidden="true" />}
                {isPicked && !isAnswer && <CircleX className="h-5 w-5" aria-hidden="true" />}
                {v}
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="min-h-12 text-center">
        {picked !== null && (
          <div className="flex flex-col items-center gap-2">
            <p className={`font-bold ${correct ? 'text-success' : 'text-danger'}`}>
              {correct ? 'Correct.' : 'Not quite.'}{' '}
              <span className="text-fg">
                {target!.value} is <span lang="de">{target!.de.text}</span>.
              </span>
            </p>
            <Button size="sm" onClick={next}>
              {q + 1 < ROUND ? 'Next question' : 'See result'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

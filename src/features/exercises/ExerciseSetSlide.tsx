import { useState } from 'react';
import { KeyRound, RotateCcw, Trophy } from 'lucide-react';
import type { ExerciseItem, LangText, SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { ExerciseItemView } from './ExerciseItemView.tsx';

/** The model answer of an item, for the answer key (null for match and sort items). */
function answerOf(item: ExerciseItem): LangText | null {
  switch (item.kind) {
    case 'fill-blank':
      return item.fullAnswer;
    case 'reorder-words':
      return item.answer;
    case 'multiple-choice':
      return item.options.find((o) => o.correct)?.text ?? null;
    default:
      return null;
  }
}

/** A practice set: numbered items, a running score, "retry only the ones I missed" and an answer key. */
export default function ExerciseSetSlide({ slide, lesson }: SlideProps<SlideOf<'exercise-set'>>) {
  const [round, setRound] = useState(0);
  const [visible, setVisible] = useState<string[]>(() => slide.items.map((i) => i.id));
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showKey, setShowKey] = useState(false);
  const answered = visible.filter((id) => id in results).length;
  const correct = visible.filter((id) => results[id]).length;
  const missed = visible.filter((id) => results[id] === false);
  const finished = answered === visible.length;

  const retryMissed = () => {
    setVisible(missed);
    setResults({});
    setRound((r) => r + 1);
  };
  const restart = () => {
    setVisible(slide.items.map((i) => i.id));
    setResults({});
    setRound((r) => r + 1);
  };

  return (
    <SlideFrame
      slide={slide}
      actions={
        <Button
          variant={showKey ? 'primary' : 'secondary'}
          size="sm"
          aria-pressed={showKey}
          onClick={() => setShowKey((v) => !v)}
        >
          <KeyRound className="h-4 w-4" aria-hidden="true" />
          {showKey ? 'Hide answer key' : 'Show answer key'}
        </Button>
      }
    >
      {showKey && (
        <section
          aria-label="Answer key"
          className="rounded-2xl border-2 border-primary bg-surface p-4 sm:p-5"
        >
          <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold">
            <KeyRound className="h-5 w-5 text-primary" aria-hidden="true" /> Answer key
          </h3>
          <ol className="grid gap-1 text-lg sm:grid-cols-2">
            {slide.items.map((it, i) => {
              const a = answerOf(it);
              return a ? (
                <li key={it.id} className="flex gap-2">
                  <span className="text-muted" aria-hidden="true">
                    {i + 1}.
                  </span>
                  <LangSpan item={a} className="font-bold" />
                </li>
              ) : null;
            })}
          </ol>
        </section>
      )}
      <p className="rounded-xl bg-surface-2 p-3 text-base">
        <RichText value={slide.instructions} />
      </p>
      <p className="text-sm font-bold text-muted" aria-live="polite">
        {answered} of {visible.length} answered · {correct} correct
      </p>
      <ol className="flex flex-col gap-3">
        {slide.items
          .filter((it) => visible.includes(it.id))
          .map((it) => (
            <li key={`${round}-${it.id}`}>
              <ExerciseItemView
                item={it}
                lessonId={lesson.id}
                number={slide.items.indexOf(it) + 1}
                onResult={(id, ok) => setResults((r) => (id in r ? r : { ...r, [id]: ok }))}
              />
            </li>
          ))}
      </ol>
      {finished && (
        <section
          aria-label="Practice summary"
          className="flex flex-col items-center gap-3 rounded-2xl border border-accent bg-surface p-6 text-center"
        >
          <Trophy className="h-9 w-9 text-accent" aria-hidden="true" />
          <p className="text-2xl font-bold">
            {correct} of {visible.length} correct first time
          </p>
          {missed.length > 0 ? (
            <>
              <p className="text-muted">
                Revisit:{' '}
                {missed.map((id) => slide.items.findIndex((i) => i.id === id) + 1).join(', ')}
              </p>
              <Button onClick={retryMissed}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Retry only the ones I missed
              </Button>
            </>
          ) : (
            <Button variant="secondary" onClick={restart}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Practise again
            </Button>
          )}
        </section>
      )}
    </SlideFrame>
  );
}

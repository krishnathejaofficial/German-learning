import { useState } from 'react';
import type { ExerciseItem } from '../../content/schema/index.ts';
import { RichText } from '../../components/ui/RichText.tsx';
import { useProgress } from '../../store/progress.ts';
import { MultipleChoice } from './MultipleChoice.tsx';
import { TypedAnswer } from './TypedAnswer.tsx';
import { MatchPairs } from './MatchPairs.tsx';
import { SortCategories } from './SortCategories.tsx';
import { Feedback } from './Feedback.tsx';

/** Renders any exercise item and reports its first result to progress and to `onResult`. */
export function ExerciseItemView({
  item,
  lessonId,
  number,
  onResult,
}: {
  item: ExerciseItem;
  lessonId: string;
  number?: number;
  onResult?: (id: string, ok: boolean) => void;
}) {
  const record = useProgress((s) => s.recordCheck);
  const report = (ok: boolean) => {
    record(lessonId, item.id, ok);
    onResult?.(item.id, ok);
  };

  if (item.kind === 'multiple-choice') {
    return (
      <MultipleChoice item={item} lessonId={lessonId} onResult={(ok) => onResult?.(item.id, ok)} />
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:p-5">
      {(number !== undefined || item.prompt) && (
        <p className="flex items-baseline gap-2 font-bold">
          {number !== undefined && (
            <span className="text-sm text-muted" aria-hidden="true">
              {number}.
            </span>
          )}
          {item.prompt && <RichText value={item.prompt} highlight />}
        </p>
      )}
      <Body item={item} report={report} number={number} />
    </div>
  );
}

function Body({
  item,
  report,
  number,
}: {
  item: Exclude<ExerciseItem, { kind: 'multiple-choice' }>;
  report: (ok: boolean) => void;
  number?: number | undefined;
}) {
  switch (item.kind) {
    case 'fill-blank': {
      const [before = '', after = ''] = item.sentence.text.split('___');
      return (
        <TypedAnswer
          label={`Answer${number !== undefined ? ` ${number}` : ''}: ${item.sentence.text.replace('___', 'blank')}`}
          accepted={[...item.accepted, item.fullAnswer.text]}
          answer={item.fullAnswer}
          gapAnswer={item.accepted[0]}
          hint={item.hint}
          explanation={item.explanation}
          before={
            before.trim() ? (
              <span lang="de" className="font-bold text-de">
                {before.trim()}
              </span>
            ) : undefined
          }
          after={
            <>
              {after.trim() && (
                <span lang="de" className="font-bold text-de">
                  {after.trim()}
                </span>
              )}
              {item.cue && <span className="text-base font-bold text-ending">({item.cue})</span>}
            </>
          }
          onResult={report}
        />
      );
    }
    case 'reorder-words':
      return (
        <TypedAnswer
          label={`Your sentence${number !== undefined ? ` ${number}` : ''}`}
          accepted={[...item.accepted, item.answer.text]}
          answer={item.answer}
          hint={item.hint}
          explanation={item.explanation}
          inputWidth="w-full sm:w-96"
          before={
            <span lang="de" className="w-full font-bold text-de">
              {item.tiles.join(' / ')}
            </span>
          }
          tiles={item.tiles}
          onResult={report}
        />
      );
    case 'match-pairs':
      return <MatchPairs item={item} onResult={report} />;
    case 'sort-categories':
      return <SortCategories item={item} onResult={report} />;
    case 'true-false':
      return <TrueFalse item={item} report={report} />;
  }
}

function TrueFalse({
  item,
  report,
}: {
  item: Extract<ExerciseItem, { kind: 'true-false' }>;
  report: (ok: boolean) => void;
}) {
  const [picked, setPicked] = useState<boolean | null>(null);
  return (
    <div className="flex flex-col gap-3">
      <p className="text-lg">
        <RichText value={item.statement} highlight />
      </p>
      <div className="flex gap-2">
        {[true, false].map((v) => (
          <button
            key={String(v)}
            type="button"
            disabled={picked !== null}
            onClick={() => {
              setPicked(v);
              report(v === item.answer);
            }}
            className="min-h-11 rounded-xl border-2 border-line-strong px-4 font-bold hover:border-primary disabled:opacity-70"
          >
            {v ? 'True' : 'False'}
          </button>
        ))}
      </div>
      {picked !== null && (
        <Feedback tone={picked === item.answer ? 'correct' : 'wrong'}>
          {item.explanation && <RichText value={item.explanation} />}
        </Feedback>
      )}
    </div>
  );
}

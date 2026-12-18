import { useRef, useState, type ReactNode } from 'react';
import { Eye, Lightbulb, RotateCcw } from 'lucide-react';
import type { LangText, RichText as RichTextT } from '../../content/schema/index.ts';
import { RichText } from '../../components/ui/RichText.tsx';
import { GermanKeys } from '../../components/ui/GermanKeys.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { checkAnswer, type AnswerResult } from '../../utils/answer.ts';
import { Feedback } from './Feedback.tsx';

/**
 * Shared typed-answer flow: input with the German letter keys, Check, a two-step hint
 * (the item's hint, then the first letters) and Show answer after a wrong attempt.
 * `onResult` fires once, on the first committed verdict (correct, wrong or shown).
 * When the answer is shown, the input is filled with the correct word (`gapAnswer`) and the
 * learner's own attempt is kept beside it for comparison.
 */
export function TypedAnswer({
  accepted,
  answer,
  gapAnswer,
  hint,
  explanation,
  label,
  before,
  after,
  tiles,
  inputWidth = 'w-40',
  onResult,
}: {
  accepted: string[];
  answer: LangText;
  /** The exact text that belongs in the input (the gap word); defaults to `answer`. */
  gapAnswer?: string;
  hint?: RichTextT | undefined;
  explanation?: RichTextT | undefined;
  label: string;
  before?: ReactNode;
  after?: ReactNode;
  tiles?: string[];
  inputWidth?: string;
  onResult?: (correct: boolean) => void;
}) {
  const [value, setValue] = useState('');
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [shown, setShown] = useState(false);
  const [attempt, setAttempt] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const reported = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const done = shown || result?.verdict === 'correct';

  const report = (ok: boolean) => {
    if (reported.current) return;
    reported.current = true;
    onResult?.(ok);
  };

  const check = () => {
    if (done || !value.trim()) return;
    const r = checkAnswer(value, accepted);
    setResult(r);
    if (r.verdict === 'correct') report(true);
    if (r.verdict === 'wrong') report(false);
  };

  const first = accepted[0] ?? answer.text;
  const prefix = first.slice(0, Math.min(2, Math.max(1, first.length - 1)));

  return (
    <div className="flex flex-col gap-3" data-no-swipe>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-lg">
        {before}
        <input
          ref={input}
          value={value}
          aria-label={label}
          disabled={done}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          lang="de"
          onChange={(e) => {
            setValue(e.target.value);
            if (result && result.verdict !== 'correct') setResult(null);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              check();
            }
          }}
          className={`${inputWidth} min-h-11 max-w-full rounded-lg border-2 bg-surface px-3 font-bold focus:border-primary focus:outline-none disabled:opacity-100 ${
            shown
              ? 'border-primary'
              : result?.verdict === 'correct'
                ? 'border-success'
                : result?.verdict === 'wrong'
                  ? 'border-danger'
                  : 'border-line-strong'
          }`}
        />
        {after}
      </div>

      {tiles && !done && (
        <div className="flex flex-wrap gap-2" aria-label="Word tiles">
          {tiles.map((t, i) => (
            <button
              key={`${t}-${i}`}
              type="button"
              lang="de"
              onClick={() => {
                setValue((v) => (v.trim() ? `${v.trim()} ${t}` : t));
                setResult(null);
                input.current?.focus();
              }}
              className="min-h-10 rounded-lg border border-line-strong bg-surface-2 px-3 font-bold hover:border-primary"
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {!done && (
        <div className="flex flex-wrap items-center gap-2">
          <GermanKeys inputRef={input} value={value} onChange={setValue} />
          <Button size="sm" onClick={check} disabled={!value.trim()}>
            Check
          </Button>
          {hintLevel < 2 && (
            <Button variant="ghost" size="sm" onClick={() => setHintLevel((h) => h + 1)}>
              <Lightbulb className="h-4 w-4" aria-hidden="true" /> Hint
            </Button>
          )}
          {result?.verdict === 'wrong' && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setAttempt(value.trim());
                setValue(gapAnswer ?? answer.text);
                setShown(true);
                report(false);
              }}
            >
              <Eye className="h-4 w-4" aria-hidden="true" /> Show answer
            </Button>
          )}
        </div>
      )}

      {hintLevel > 0 && !done && (
        <p className="text-sm text-muted">
          {hint && <RichText value={hint} />}
          {hint && hintLevel > 1 && ' '}
          {(!hint || hintLevel > 1) && (
            <>
              It starts with{' '}
              <span lang="de" className="font-bold text-fg">
                {prefix}
              </span>
              {' ...'}
            </>
          )}
        </p>
      )}

      <div aria-live="polite">
        {result && !shown && result.verdict !== 'correct' && (
          <Feedback
            tone={result.verdict}
            actions={
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setResult(null);
                  input.current?.focus();
                }}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Try again
              </Button>
            }
          >
            {result.note ?? 'Check the form and try again.'}
          </Feedback>
        )}
        {done && (
          <Feedback tone={shown ? 'shown' : 'correct'}>
            {shown && attempt && (
              <p className="text-sm">
                You wrote:{' '}
                <span lang="de" className="font-bold line-through">
                  {attempt}
                </span>
              </p>
            )}
            <p className="text-lg">
              <Highlighted text={answer.text} part={gapAnswer} />
            </p>
            {result?.note && !shown && <p className="text-sm">{result.note}</p>}
            {explanation && (
              <p className="mt-1 text-sm">
                <RichText value={explanation} />
              </p>
            )}
          </Feedback>
        )}
      </div>
    </div>
  );
}

/** The full answer with the gap word marked, so the learner sees exactly what goes in the box. */
function Highlighted({ text, part }: { text: string; part?: string | undefined }) {
  const at = part && part !== text ? text.indexOf(part) : -1;
  if (!part || at < 0) {
    return (
      <span lang="de" className="font-bold">
        {text}
      </span>
    );
  }
  return (
    <span lang="de">
      {text.slice(0, at)}
      <span className="rounded bg-surface px-1 font-bold underline decoration-2 underline-offset-4">
        {part}
      </span>
      {text.slice(at + part.length)}
    </span>
  );
}

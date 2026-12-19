import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { QuickCheck } from '../exercises/QuickCheck.tsx';
import { KeyChip } from '../../components/ui/ColourKey.tsx';
import {
  MarkedSentence,
  PRONOUN_WORDS,
  QUESTION_WORDS,
} from '../../components/ui/MarkedSentence.tsx';

const firstColour = (w: string) => {
  const k = w.toLowerCase();
  if (PRONOUN_WORDS.some((p) => p.toLowerCase() === k)) return 'text-pronoun';
  if (QUESTION_WORDS.includes(k)) return 'text-question';
  return 'text-de';
};

/** Three slots per sentence: position 1, position 2 (always the verb) and the rest. */
export default function WordOrderSlide({
  slide,
  lesson,
}: SlideProps<SlideOf<'word-order-visualizer'>>) {
  return (
    <SlideFrame slide={slide}>
      <div className="overflow-hidden rounded-2xl border border-line">
        <table className="w-full border-collapse text-left">
          <thead className="bg-surface">
            <tr>
              <th scope="col" className="px-4 py-3">
                <KeyChip kind="de" label="Position 1" />
              </th>
              <th scope="col" className="px-4 py-3">
                <KeyChip kind="verb" label="Position 2: verb" />
              </th>
              <th scope="col" className="px-4 py-3">
                <KeyChip kind="ex" label="Rest of sentence" />
              </th>
            </tr>
          </thead>
          <tbody>
            {slide.rows.map((r, i) => (
              <tr key={i} className="border-t-2 border-surface text-lg">
                <td className={`bg-de-soft px-4 py-3 font-extrabold ${firstColour(r.p1.text)}`}>
                  <LangSpan item={r.p1} />
                </td>
                <td className="bg-ending-soft px-4 py-3 font-extrabold text-ending">
                  <LangSpan item={r.verb} />
                </td>
                <td className="bg-ex-soft px-4 py-3 font-medium">
                  <MarkedSentence
                    text={r.rest.text}
                    marks={[{ words: PRONOUN_WORDS, kind: 'pronoun' }]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <QuickCheck items={slide.check} lessonId={lesson.id} />
    </SlideFrame>
  );
}

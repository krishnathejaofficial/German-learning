import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { QuickCheck } from '../exercises/QuickCheck.tsx';
import { KeyLegend } from '../../components/ui/ColourKey.tsx';
import { MarkedSentence, PRONOUN_WORDS, verbOf } from '../../components/ui/MarkedSentence.tsx';

/** Question-word cards with their example questions. */
export default function QuestionWordsSlide({
  slide,
  lesson,
}: SlideProps<SlideOf<'question-words'>>) {
  return (
    <SlideFrame slide={slide}>
      <KeyLegend kinds={['question', 'en', 'verb', 'pronoun']} />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {slide.items.map((q) => (
          <li
            key={q.word.text}
            className="flex flex-col gap-2 rounded-2xl border border-line border-t-4 border-t-question bg-question-soft p-4"
          >
            <p className="flex items-baseline justify-between gap-2">
              <LangSpan
                item={q.word}
                className="font-serif text-3xl font-extrabold text-question"
              />
              <LangSpan item={q.meaning} className="font-bold text-en" />
            </p>
            <p className="text-lg font-medium">
              <MarkedSentence
                text={q.example.text}
                marks={[
                  { words: [q.word.text], kind: 'question' },
                  { words: [verbOf(q.example.text)], kind: 'verb' },
                  { words: PRONOUN_WORDS, kind: 'pronoun' },
                ]}
              />
            </p>
            {q.exampleEn && (
              <p className="text-sm text-en">
                <LangSpan item={q.exampleEn} />
              </p>
            )}
          </li>
        ))}
      </ul>
      <QuickCheck items={slide.check} lessonId={lesson.id} />
    </SlideFrame>
  );
}

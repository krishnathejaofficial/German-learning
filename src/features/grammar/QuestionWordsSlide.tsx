import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { QuickCheck } from '../exercises/QuickCheck.tsx';

/** Question-word cards with their example questions. */
export default function QuestionWordsSlide({
  slide,
  lesson,
}: SlideProps<SlideOf<'question-words'>>) {
  return (
    <SlideFrame slide={slide}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {slide.items.map((q) => (
          <li
            key={q.word.text}
            className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-4"
          >
            <p className="flex items-baseline justify-between gap-2">
              <LangSpan item={q.word} className="font-serif text-3xl font-bold text-heading" />
              <LangSpan item={q.meaning} className="text-muted" />
            </p>
            <p className="text-lg font-bold">
              <LangSpan item={q.example} />
            </p>
            {q.exampleEn && (
              <p className="text-sm text-muted">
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

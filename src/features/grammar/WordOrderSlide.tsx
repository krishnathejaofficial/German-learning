import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { LangSpan } from '../../components/ui/LangSpan.tsx';
import { QuickCheck } from '../exercises/QuickCheck.tsx';

/** Three slots per sentence: position 1, position 2 (always the verb) and the rest. */
export default function WordOrderSlide({
  slide,
  lesson,
}: SlideProps<SlideOf<'word-order-visualizer'>>) {
  return (
    <SlideFrame slide={slide}>
      <div className="overflow-hidden rounded-2xl border border-line">
        <table className="w-full border-collapse text-left">
          <thead className="bg-royal-900 text-ivory-50">
            <tr>
              <th scope="col" className="px-4 py-3 text-sm font-bold">
                Position 1
              </th>
              <th scope="col" className="px-4 py-3 text-sm font-bold">
                Position 2 (verb)
              </th>
              <th scope="col" className="px-4 py-3 text-sm font-bold">
                Rest of sentence
              </th>
            </tr>
          </thead>
          <tbody>
            {slide.rows.map((r, i) => (
              <tr key={i} className="border-t border-line bg-surface text-lg">
                <td className="px-4 py-3 font-bold">
                  <LangSpan item={r.p1} />
                </td>
                <td className="bg-primary-soft px-4 py-3 font-bold text-on-primary-soft">
                  <LangSpan item={r.verb} />
                </td>
                <td className="px-4 py-3">
                  <LangSpan item={r.rest} />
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

import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { RichText } from '../../components/ui/RichText.tsx';
import { Badge } from '../../components/ui/Badge.tsx';
import { ExerciseItemView } from '../exercises/ExerciseItemView.tsx';
import { KeyLegend } from '../../components/ui/ColourKey.tsx';
import { MarkedSentence, verbOf } from '../../components/ui/MarkedSentence.tsx';

/** du and Sie side by side, the rules, and a "who would you use this with?" sort. */
export default function FormalInformalSlide({
  slide,
  lesson,
}: SlideProps<SlideOf<'formal-informal'>>) {
  return (
    <SlideFrame slide={slide}>
      <KeyLegend kinds={['pronoun', 'verb']} labels={{ pronoun: 'du / Sie' }} />
      <div className="grid gap-3 md:grid-cols-2">
        {(['informal', 'formal'] as const).map((reg) => (
          <section
            key={reg}
            aria-label={reg === 'informal' ? 'Informal (du)' : 'Formal (Sie)'}
            className={`rounded-2xl border border-line border-t-4 p-4 ${
              reg === 'formal' ? 'border-t-de bg-de-soft' : 'border-t-en bg-en-soft'
            }`}
          >
            <p className="mb-3">
              <Badge tone={reg}>{reg === 'formal' ? 'Formal (Sie)' : 'Informal (du)'}</Badge>
            </p>
            <ul className="flex flex-col gap-2">
              {slide.pairs.map((p, i) => (
                <li key={i} className="de-text font-medium text-de">
                  <MarkedSentence
                    text={p[reg].text}
                    marks={[
                      { words: [reg === 'formal' ? 'Sie' : 'du'], kind: 'pronoun' },
                      { words: [verbOf(p[reg].text)], kind: 'verb' },
                    ]}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <ul className="flex flex-col gap-2">
        {slide.rules.map((r, i) => (
          <li key={i} className="flex gap-3 rounded-xl bg-surface-2 p-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <RichText value={r} highlight />
          </li>
        ))}
      </ul>
      {slide.sort && (
        <section aria-label="Who would you use this with?" className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">Who would you use this with?</h3>
          <ExerciseItemView item={slide.sort} lessonId={lesson.id} />
        </section>
      )}
    </SlideFrame>
  );
}

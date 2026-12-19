import { RotateCcw } from 'lucide-react';
import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { TeacherNoteButton } from './TeacherNote.tsx';
import { useProgress } from '../../store/progress.ts';
import { Checklist } from './Checklist.tsx';

/** "I can ..." statements; anything not ticked offers a jump back to the slide that teaches it. */
export default function SelfCheckSlide({ slide, lesson, goTo }: SlideProps<SlideOf<'self-check'>>) {
  const ticks = useProgress((s) => s.lessons[lesson.id]?.ticks);
  const done = slide.statements.filter((t) => ticks?.[t.id]).length;
  const all = done === slide.statements.length;
  return (
    <SlideFrame slide={slide} actions={<TeacherNoteButton lesson={lesson} />}>
      <p
        className={`rounded-xl p-3 font-bold ${all ? 'bg-success-soft text-success' : 'bg-surface-2'}`}
        aria-live="polite"
      >
        {all
          ? `All ${slide.statements.length} ticked. You are ready to move on.`
          : `${done} of ${slide.statements.length} ticked. Tick what you can already do.`}
      </p>
      <Checklist
        lessonId={lesson.id}
        items={slide.statements}
        label="Self-check"
        extra={(id, ticked) => {
          const target = slide.statements.find((s) => s.id === id)?.practiseSlideId;
          if (ticked || !target || !goTo) return null;
          return (
            <button
              type="button"
              onClick={() => goTo(target)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-bold text-primary hover:bg-primary-soft"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Practise this again
            </button>
          );
        }}
      />
    </SlideFrame>
  );
}

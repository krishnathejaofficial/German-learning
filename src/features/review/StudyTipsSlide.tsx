import type { SlideOf } from '../../content/schema/index.ts';
import type { SlideProps } from '../lesson-player/SlideRenderer.tsx';
import { SlideFrame } from '../slides/SlideFrame.tsx';
import { TeacherNoteButton } from './TeacherNote.tsx';
import { useProgress } from '../../store/progress.ts';
import { Checklist } from './Checklist.tsx';

/** Study tips as a checklist the learner ticks off over the week. */
export default function StudyTipsSlide({ slide, lesson }: SlideProps<SlideOf<'study-tips'>>) {
  const ticks = useProgress((s) => s.lessons[lesson.id]?.ticks);
  const done = slide.tips.filter((t) => ticks?.[t.id]).length;
  return (
    <SlideFrame slide={slide} actions={<TeacherNoteButton lesson={lesson} />}>
      <p className="text-sm font-bold text-muted" aria-live="polite">
        {done} of {slide.tips.length} done
      </p>
      <Checklist lessonId={lesson.id} items={slide.tips} label="Study tips" />
    </SlideFrame>
  );
}

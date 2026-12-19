import { useParams } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { courseConfig, getLevel, lessonDisplayTitle, lessonPath } from '../../content/registry.ts';
import { useProgress } from '../../store/progress.ts';
import { lessonRows, levelFraction, suggestedLessonId } from '../../features/course/lessonState.ts';
import { ButtonLink } from '../../components/ui/Button.tsx';
import { ProgressRing } from '../../components/ui/ProgressRing.tsx';
import { Ornament, SwirlBackground } from '../../components/ui/Ornament.tsx';

export default function LevelOverview() {
  const level = getLevel(useParams().levelId)!;
  const progress = useProgress();
  const rows = lessonRows(level, progress, undefined, courseConfig.unlockMode);
  const nextId = suggestedLessonId(level, progress);
  const next = level.lessons.find((l) => l.id === nextId);
  const started = Object.keys(progress.lessons).some((id) => id.startsWith(`${level.id}-`));
  const ready = level.lessons.filter((l) => l.status === 'available').length;
  const done = rows.filter((r) => r.completed).length;

  return (
    <div className="relative isolate overflow-hidden">
      <SwirlBackground />
      <div className="relative mx-auto max-w-3xl px-4 py-10 sm:px-8 sm:py-14">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted">
            Level {level.code}
          </p>
          <h1 className="mt-1 text-4xl font-semibold sm:text-5xl">{level.name}</h1>
          <p className="mt-3 text-lg text-muted">{level.description}</p>
          <Ornament className="mt-6 max-w-xs" />
        </motion.div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
            <ProgressRing
              value={levelFraction(level, progress)}
              label={`${level.code} progress`}
              size={48}
              showText
            />
            <span className="text-sm">
              <span className="block font-bold">{done} of 12</span>
              <span className="text-muted">completed</span>
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
            <BookOpen className="h-8 w-8 text-primary" aria-hidden="true" />
            <span className="text-sm">
              <span className="block font-bold">{ready} of 12</span>
              <span className="text-muted">lessons ready</span>
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
            <Clock className="h-8 w-8 text-primary" aria-hidden="true" />
            <span className="text-sm">
              <span className="block font-bold">{12 - ready}</span>
              <span className="text-muted">being prepared</span>
            </span>
          </div>
        </div>

        {next ? (
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow)]">
            <p className="text-sm font-bold uppercase tracking-wide text-muted">
              {started ? 'Up next' : 'Start here'}
            </p>
            <p className="mt-1 text-2xl font-bold">
              Lesson {next.number}: <span lang="de">{lessonDisplayTitle(next)}</span>
            </p>
            {next.subtitle && <p className="text-muted">{next.subtitle}</p>}
            {next.estimatedMinutes && (
              <p className="mt-1 text-sm text-muted">About {next.estimatedMinutes} minutes</p>
            )}
            <ButtonLink to={lessonPath(next)} size="lg" className="mt-5">
              {started ? 'Continue' : 'Start'} <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
            <p className="text-xl font-bold">The lessons for {level.code} are being prepared.</p>
            <p className="mt-1 text-muted">
              Each lesson appears in the Lessons menu (top left) as soon as it is ready.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

import { Navigate, useLoaderData } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Clock, LayoutList, RotateCcw, Target, Trophy } from 'lucide-react';
import type { LessonLoaderData } from '../loaders.ts';
import {
  getLevel,
  getNextLessonMeta,
  lessonDisplayTitle,
  lessonPath,
} from '../../content/registry.ts';
import { useProgress } from '../../store/progress.ts';
import { formatDuration } from '../../utils/format.ts';
import { ButtonLink } from '../../components/ui/Button.tsx';
import { Ornament, SwirlBackground } from '../../components/ui/Ornament.tsx';
import { SpeakButton } from '../../components/speech/SpeakButton.tsx';
import { Celebration } from '../../features/lesson-player/Celebration.tsx';
import { de } from '../../content/helpers.ts';

export default function CompletePage() {
  const { meta, lesson } = useLoaderData() as LessonLoaderData;
  const p = useProgress((s) => s.lessons[meta.id]);
  if (!lesson || !p?.completedAt) return <Navigate to={lessonPath(meta)} replace />;

  const level = getLevel(meta.levelId)!;
  const next = getNextLessonMeta(meta.id);
  const checks = Object.values(p.checks);
  const correct = checks.filter(Boolean).length;
  const heading = de(`Lektion ${meta.number} abgeschlossen`);

  const stats = [
    { icon: BookOpen, label: 'Words and phrases', value: String(lesson.vocabulary.length) },
    { icon: Clock, label: 'Time spent', value: formatDuration(p.timeSpentMs) },
    {
      icon: LayoutList,
      label: 'Slides viewed',
      value: `${Math.min(p.visited.length, lesson.slides.length)} of ${lesson.slides.length}`,
    },
    ...(checks.length
      ? [{ icon: Target, label: 'Quick checks correct', value: `${correct} of ${checks.length}` }]
      : []),
  ];

  return (
    <div className="relative isolate min-h-[calc(100dvh-4rem)] overflow-hidden">
      <SwirlBackground />
      <Celebration />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-12 text-center">
        <motion.span
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 13 }}
          className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-royal-900 text-gold-400 shadow-xl ring-4 ring-accent/40"
        >
          <Trophy className="h-12 w-12" aria-hidden="true" />
        </motion.span>
        <div>
          <h1
            className="flex items-center justify-center gap-2 text-4xl font-semibold sm:text-5xl"
            lang="de"
          >
            {heading.text}
          </h1>
          <p className="mt-2 flex items-center justify-center gap-2 text-lg text-muted">
            Lesson {meta.number} completed
            <SpeakButton item={heading} size="sm" showSlow={false} />
          </p>
        </div>
        <Ornament className="w-full max-w-xs" />
        <ul className="flex w-full flex-wrap justify-center gap-3">
          {stats.map((s, i) => (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-left sm:w-[calc(50%-0.375rem)]"
            >
              <s.icon className="h-7 w-7 text-primary" aria-hidden="true" />
              <span>
                <span className="block text-xl font-bold">{s.value}</span>
                <span className="text-sm text-muted">{s.label}</span>
              </span>
            </motion.li>
          ))}
        </ul>

        {next && (
          <ButtonLink
            to={lessonPath(next)}
            size="lg"
            className="mt-2 w-full sm:w-auto"
            data-testid="next-lesson"
          >
            {next.status === 'available' ? (
              <>
                Next lesson: <span lang="de">{lessonDisplayTitle(next)}</span>
              </>
            ) : (
              'Next lesson (coming soon)'
            )}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </ButtonLink>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink to={`${lessonPath(meta)}?review=1`} variant="secondary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Review this lesson
          </ButtonLink>
          <ButtonLink to={`/level/${level.id}`} variant="secondary">
            <LayoutList className="h-4 w-4" aria-hidden="true" /> Back to lessons
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

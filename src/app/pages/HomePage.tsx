import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { getLessonMeta, lessonDisplayTitle, lessonPath, levels } from '../../content/registry.ts';
import { useProgress } from '../../store/progress.ts';
import { levelFraction } from '../../features/course/lessonState.ts';
import { ProgressRing } from '../../components/ui/ProgressRing.tsx';
import { Ornament, SwirlBackground } from '../../components/ui/Ornament.tsx';

/** Each level card gets its own colour from the course palette (with its code as the label). */
const LEVEL_TONE = [
  { border: 'border-t-de', text: 'text-de' },
  { border: 'border-t-en', text: 'text-en' },
  { border: 'border-t-ex', text: 'text-ex' },
  { border: 'border-t-ending', text: 'text-ending' },
];

export default function HomePage() {
  const progress = useProgress();
  const last = progress.lastLesson ? getLessonMeta(progress.lastLesson.lessonId) : undefined;
  return (
    <main id="main" className="relative isolate min-h-[calc(100dvh-4rem)] overflow-hidden">
      <SwirlBackground />
      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h1 className="text-4xl font-extrabold sm:text-6xl">Choose your level</h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted">
            Twelve lessons per level, one concept at a time.
          </p>
          <Ornament className="mx-auto mt-6 max-w-xs" />
        </motion.div>

        {last && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mx-auto mt-8 max-w-xl"
          >
            <Link
              to={lessonPath(last)}
              className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow)] transition hover:-translate-y-0.5"
            >
              <PlayCircle className="h-10 w-10 shrink-0 text-primary" aria-hidden="true" />
              <span className="flex-1">
                <span className="block text-sm font-bold uppercase tracking-wide text-muted">
                  Continue where you left off
                </span>
                <span className="block text-lg font-bold">
                  {last.levelId.toUpperCase()} · Lesson {last.number}:{' '}
                  <span lang="de">{lessonDisplayTitle(last)}</span>
                </span>
              </span>
              <ArrowRight
                className="h-5 w-5 text-muted transition group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        )}

        <ul className="mt-10 grid gap-4 sm:grid-cols-2" aria-label="Levels">
          {levels.map((level, i) => {
            const tone = LEVEL_TONE[i % LEVEL_TONE.length]!;
            const ready = level.lessons.filter((l) => l.status === 'available').length;
            return (
              <motion.li
                key={level.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.35 }}
              >
                <Link
                  to={`/level/${level.id}`}
                  className={`group relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl border border-line border-t-8 bg-surface p-6 shadow-[var(--shadow)] transition hover:-translate-y-1 hover:border-accent ${tone.border}`}
                >
                  <span className="flex items-start justify-between gap-4">
                    <span>
                      <span className={`font-serif text-5xl font-extrabold ${tone.text}`}>
                        {level.code}
                      </span>
                      <span className="mt-1 block text-lg font-bold">{level.name}</span>
                    </span>
                    <ProgressRing
                      value={levelFraction(level, progress)}
                      label={`${level.code} progress`}
                      size={48}
                      showText
                    />
                  </span>
                  <span className="text-muted">{level.description}</span>
                  <span className="mt-auto flex items-center justify-between pt-2 text-sm">
                    <span className="font-bold text-muted">
                      {ready} of {level.lessons.length} lessons ready
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-primary">
                      Open{' '}
                      <ArrowRight
                        className="h-4 w-4 transition group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}

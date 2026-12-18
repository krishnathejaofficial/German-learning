import { ArrowLeft, Hourglass } from 'lucide-react';
import type { LessonMeta } from '../../content/schema/index.ts';
import {
  getLevel,
  getPreviousLessonMeta,
  lessonDisplayTitle,
  lessonPath,
} from '../../content/registry.ts';
import { ButtonLink } from '../../components/ui/Button.tsx';
import { SwirlBackground } from '../../components/ui/Ornament.tsx';

export function ComingSoon({ meta }: { meta: LessonMeta }) {
  const level = getLevel(meta.levelId)!;
  const prev = getPreviousLessonMeta(meta.id);
  return (
    <div className="relative isolate overflow-hidden">
      <SwirlBackground />
      <div className="relative mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center gap-4 p-6 text-center">
        <Hourglass className="h-12 w-12 text-accent" aria-hidden="true" />
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted">
          {level.code} {level.name} · Lesson {meta.number}
        </p>
        <h1 className="text-3xl font-semibold sm:text-4xl">This lesson is being prepared</h1>
        <p className="text-lg text-muted">
          It will appear here as soon as it is ready. Until then, keep practising the lessons you
          have.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {prev && prev.status === 'available' && (
            <ButtonLink to={lessonPath(prev)} variant="secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous lesson:{' '}
              <span lang="de">{lessonDisplayTitle(prev)}</span>
            </ButtonLink>
          )}
          <ButtonLink to={`/level/${level.id}`}>Back to {level.code} overview</ButtonLink>
        </div>
      </div>
    </div>
  );
}

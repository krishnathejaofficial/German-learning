import { data, type LoaderFunctionArgs } from 'react-router';
import { getLessonMeta } from '../content/registry.ts';
import type { Lesson, LessonMeta } from '../content/schema/index.ts';

export interface LessonLoaderData {
  meta: LessonMeta;
  lesson: Lesson | null;
}

/** Loads a lesson's content with a dynamic import (one chunk per lesson). */
export async function lessonLoader({ params }: LoaderFunctionArgs): Promise<LessonLoaderData> {
  const meta = getLessonMeta(params.lessonId);
  if (!meta || meta.levelId !== params.levelId) throw data('Lesson not found', { status: 404 });
  if (meta.status !== 'available' || !meta.load) return { meta, lesson: null };
  const mod = await meta.load();
  // Validate in development so content errors surface immediately; production trusts the
  // build-time check (npm run validate:content).
  // The schema (and Zod) is imported only in development, keeping it out of the production bundle.
  if (import.meta.env.DEV) {
    const { LessonSchema } = await import('../content/schema/index.ts');
    return { meta, lesson: LessonSchema.parse(mod.default) };
  }
  return { meta, lesson: mod.default };
}

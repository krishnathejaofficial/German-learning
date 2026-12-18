import { useLoaderData, useSearchParams } from 'react-router';
import type { LessonLoaderData } from '../loaders.ts';
import { ComingSoon } from './ComingSoon.tsx';
import { LessonPlayer } from '../../features/lesson-player/LessonPlayer.tsx';

export default function LessonPage() {
  const { meta, lesson } = useLoaderData() as LessonLoaderData;
  const [params] = useSearchParams();
  if (!lesson) return <ComingSoon meta={meta} />;
  const review = params.get('review') === '1';
  return (
    <LessonPlayer
      key={`${lesson.id}:${review}`}
      meta={meta}
      lesson={lesson}
      startFromBeginning={review}
    />
  );
}

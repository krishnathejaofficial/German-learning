import { useCallback } from 'react';
import { Outlet, useParams } from 'react-router';
import { getLevel } from '../../content/registry.ts';
import { useUi } from '../../store/ui.ts';
import { Drawer } from '../../components/ui/Drawer.tsx';
import { LessonList } from './LessonList.tsx';
import { NotFoundPage } from '../pages/NotFoundPage.tsx';

/**
 * Level shell. The 12-lesson list lives in a drawer on every screen size, opened from the
 * menu button in the header, so the slide can use the full width when a teacher presents.
 */
export function LevelLayout() {
  const { levelId, lessonId } = useParams();
  const level = getLevel(levelId);
  const open = useUi((s) => s.lessonDrawerOpen);
  const setOpen = useUi((s) => s.setLessonDrawer);
  const close = useCallback(() => setOpen(false), [setOpen]);
  if (!level) return <NotFoundPage />;
  return (
    <div className="mx-auto flex w-full max-w-[120rem]">
      <Drawer open={open} onClose={close} title={`${level.code} ${level.name}`}>
        <LessonList level={level} openLessonId={lessonId} onNavigate={close} />
      </Drawer>
      <main id="main" className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}

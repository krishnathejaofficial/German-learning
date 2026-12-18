import { useCallback } from 'react';
import { Outlet, useParams } from 'react-router';
import { getLevel } from '../../content/registry.ts';
import { useUi } from '../../store/ui.ts';
import { Drawer } from '../../components/ui/Drawer.tsx';
import { LessonList } from './LessonList.tsx';
import { NotFoundPage } from '../pages/NotFoundPage.tsx';

/** Level shell: persistent 12-lesson sidebar on desktop, drawer on small screens. */
export function LevelLayout() {
  const { levelId, lessonId } = useParams();
  const level = getLevel(levelId);
  const open = useUi((s) => s.lessonDrawerOpen);
  const setOpen = useUi((s) => s.setLessonDrawer);
  const close = useCallback(() => setOpen(false), [setOpen]);
  if (!level) return <NotFoundPage />;
  return (
    <div className="mx-auto flex w-full max-w-[90rem]">
      <aside
        aria-label={`${level.code} lessons`}
        className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-72 shrink-0 overflow-y-auto border-r border-line bg-surface/60 backdrop-blur lg:block"
      >
        <LessonList level={level} openLessonId={lessonId} />
      </aside>
      <Drawer open={open} onClose={close} title={`${level.code} ${level.name}`}>
        <LessonList level={level} openLessonId={lessonId} onNavigate={close} />
      </Drawer>
      <main id="main" className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}

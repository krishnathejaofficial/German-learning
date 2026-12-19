import { Link, NavLink, useMatch } from 'react-router';
import { Menu, Settings } from 'lucide-react';
import { Logo } from '../../components/ui/Logo.tsx';
import { ProgressRing } from '../../components/ui/ProgressRing.tsx';
import { getLevel, levels } from '../../content/registry.ts';
import { useProgress } from '../../store/progress.ts';
import { useUi } from '../../store/ui.ts';
import { levelFraction } from '../../features/course/lessonState.ts';
import { LevelMenu } from './LevelMenu.tsx';

/** Global header: logo, level switcher, progress, settings. Nothing else. */
export function Header() {
  const match = useMatch('/level/:levelId/*');
  const level = getLevel(match?.params.levelId);
  const progress = useProgress();
  const openDrawer = useUi((s) => s.setLessonDrawer);

  const fraction = level
    ? levelFraction(level, progress)
    : levels.reduce((sum, l) => sum + levelFraction(l, progress), 0) / levels.length;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[var(--header-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[120rem] items-center gap-2 px-3 sm:px-5">
        {level && (
          <button
            type="button"
            aria-label="Open the lessons menu"
            onClick={() => openDrawer(true)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-2.5 font-bold text-fg hover:border-primary sm:px-3"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
            <span className="hidden sm:inline">Lessons</span>
          </button>
        )}
        <Link to="/" aria-label="Avinya Astra German, home" className="mr-auto min-w-0 rounded-lg">
          <Logo />
        </Link>

        <span className="sm:hidden">
          <LevelMenu current={level} />
        </span>
        <nav
          aria-label="Levels"
          className="hidden items-center rounded-xl border border-line bg-surface p-0.5 sm:flex"
        >
          {levels.map((l) => (
            <NavLink
              key={l.id}
              to={`/level/${l.id}`}
              aria-label={`${l.code} ${l.name}`}
              className={({ isActive }) =>
                `inline-flex h-9 min-w-9 items-center justify-center rounded-[10px] px-2 text-sm font-bold transition-colors sm:min-w-11 ${
                  isActive ? 'bg-primary text-on-primary' : 'text-muted hover:text-fg'
                }`
              }
            >
              {l.code}
            </NavLink>
          ))}
        </nav>

        <span className="hidden sm:inline-flex">
          <ProgressRing
            value={fraction}
            label={level ? `${level.code} progress` : 'Course progress'}
            size={38}
            showText
          />
        </span>

        <Link
          to="/settings"
          aria-label="Settings"
          title="Settings"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-fg hover:bg-surface-2"
        >
          <Settings className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

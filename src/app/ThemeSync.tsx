import { useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { useSettings } from '../store/settings.ts';

function useSystemDark() {
  const [dark, setDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
  );
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return;
    const on = (e: MediaQueryListEvent) => setDark(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return dark;
}

/** Applies theme, text size and reduce-motion settings to <html> and to Motion. */
export function ThemeSync({ children }: { children: ReactNode }) {
  const theme = useSettings((s) => s.theme);
  const textSize = useSettings((s) => s.textSize);
  const reduceMotion = useSettings((s) => s.reduceMotion);
  const systemDark = useSystemDark();
  const resolved = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;

  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = resolved;
    el.dataset.textSize = textSize;
    el.dataset.reduceMotion = String(reduceMotion);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', resolved === 'dark' ? '#071634' : '#FBF8F0');
  }, [resolved, textSize, reduceMotion]);

  return <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>{children}</MotionConfig>;
}

import { Outlet, ScrollRestoration } from 'react-router';
import { Header } from './Header.tsx';
import { ThemeSync } from '../ThemeSync.tsx';
import { VoiceNotice } from '../../components/speech/VoiceNotice.tsx';

export function RootLayout() {
  return (
    <ThemeSync>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        Skip to content
      </a>
      <Header />
      <VoiceNotice />
      <Outlet />
      <ScrollRestoration />
    </ThemeSync>
  );
}

export function PageLoading() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-line border-t-primary" />
    </div>
  );
}

import { createBrowserRouter } from 'react-router';
import { RootLayout, PageLoading } from './layout/RootLayout.tsx';
import { LevelLayout } from './layout/LevelLayout.tsx';
import { NotFoundPage, RouteError } from './pages/NotFoundPage.tsx';
import { lessonLoader } from './loaders.ts';

export const routes = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <PageLoading />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('./pages/HomePage.tsx')).default }),
      },
      {
        path: 'settings',
        lazy: async () => ({ Component: (await import('./pages/SettingsPage.tsx')).default }),
      },
      {
        path: 'level/:levelId',
        element: <LevelLayout />,
        errorElement: <RouteError />,
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('./pages/LevelOverview.tsx')).default }),
          },
          {
            path: 'lesson/:lessonId',
            loader: lessonLoader,
            lazy: async () => ({ Component: (await import('./pages/LessonPage.tsx')).default }),
          },
          {
            path: 'lesson/:lessonId/complete',
            loader: lessonLoader,
            lazy: async () => ({ Component: (await import('./pages/CompletePage.tsx')).default }),
          },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);

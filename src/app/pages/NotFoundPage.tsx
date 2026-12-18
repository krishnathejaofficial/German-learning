import { isRouteErrorResponse, useRouteError } from 'react-router';
import { Compass } from 'lucide-react';
import { ButtonLink } from '../../components/ui/Button.tsx';

export function NotFoundPage() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 p-6 text-center"
    >
      <Compass className="h-12 w-12 text-accent" aria-hidden="true" />
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="text-muted">The page you are looking for does not exist or has moved.</p>
      <ButtonLink to="/">Back to home</ButtonLink>
    </main>
  );
}

export function RouteError() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;
  if (import.meta.env.DEV) console.error(error);
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 p-6 text-center"
    >
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="text-muted">Please reload the page. Your progress is saved on this device.</p>
      <ButtonLink to="/">Back to home</ButtonLink>
    </main>
  );
}

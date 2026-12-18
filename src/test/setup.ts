import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Vitest globals are off, so React Testing Library's automatic cleanup must be registered here.
afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

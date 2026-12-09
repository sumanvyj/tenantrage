import { beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Testing Library only auto-cleans when Vitest globals are enabled.
afterEach(cleanup);

// Every test starts on the home page: routes are real paths, so one test's
// navigation would otherwise carry into the next.
beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

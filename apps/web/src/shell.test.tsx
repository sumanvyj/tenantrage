import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { tenantIssues, type TenantIssue } from '@ratl/shared';
import { App } from './App.tsx';
import { ErrorBoundary } from './ErrorBoundary.tsx';
import { I18nProvider } from './i18n/I18nProvider.tsx';
import { hrefFor, parseLocation } from './lib/routing.ts';

const go = (hash: string) =>
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

const issueById = (id: string) => tenantIssues.find((i) => i.id === id)!;
const DEPOSIT = issueById('deposit-not-returned');
const INTEREST = issueById('deposit-interest-unpaid');

beforeEach(() => {
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('malformed links', () => {
  it('parse as not found instead of throwing', () => {
    expect(parseLocation('/', '#/issues/%')).toEqual({ name: 'not-found' });
    expect(parseLocation('/', '#/issues/%E0%A4%A')).toEqual({
      name: 'not-found',
    });
    expect(parseLocation('/', '#/issues/%E0%A4%A/intake')).toEqual({
      name: 'not-found',
    });
  });

  it('show the not-found page', async () => {
    render(<App />);
    await go('#/issues/%E0%A4%A');
    expect(screen.getByText('Page not found')).toBeInTheDocument();
    await go('#/issues/%');
    expect(screen.getByText('Page not found')).toBeInTheDocument();
  });
});

describe('error boundary', () => {
  it('shows a message and a way home when the app crashes', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const broken = {
      ...DEPOSIT,
      get title(): string {
        throw new Error('broken issue');
      },
    } as TenantIssue;
    render(<App issues={[broken]} />);
    expect(
      screen.getByRole('heading', { name: 'Something went wrong' }),
    ).toHaveFocus();
    expect(
      screen.getByRole('link', { name: 'Go to the home page' }),
    ).toHaveAttribute('href', hrefFor({ name: 'home' }));
    expect(document.title).toBe(
      'Something went wrong – Rage Against the Landlord',
    );
  });

  it('recovers on the next navigation', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    let crash = true;
    function Page() {
      if (crash) throw new Error('boom');
      return <p>Working again</p>;
    }
    render(
      <ErrorBoundary>
        <Page />
      </ErrorBoundary>,
    );
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    crash = false;
    fireEvent.click(screen.getByRole('link', { name: 'Go to the home page' }));
    expect(screen.getByText('Working again')).toBeInTheDocument();
    // Let jsdom finish the link's queued navigation before the next test.
    await act(() => new Promise((resolve) => setTimeout(resolve, 0)));
  });

  it('shows its message in the reader’s language', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    function Page(): never {
      throw new Error('boom');
    }
    render(
      <I18nProvider initialLocale="es">
        <ErrorBoundary>
          <Page />
        </ErrorBoundary>
      </I18nProvider>,
    );
    expect(screen.getByText('Algo salió mal')).toBeInTheDocument();
  });
});

describe('page changes', () => {
  it('leaves focus alone on first load', () => {
    render(<App />);
    expect(document.body).toHaveFocus();
  });

  it('move focus to the new page heading', async () => {
    render(<App />);
    await go(`#/issues/${DEPOSIT.id}`);
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
    expect(document.activeElement).toHaveTextContent(DEPOSIT.title);

    fireEvent.click(screen.getByRole('button', { name: 'Build your case' }));
    await go(window.location.hash);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Build your case.' }),
    ).toHaveFocus();
  });

  it('move focus after a redirect too', async () => {
    render(<App />);
    await go(`#/issues/${DEPOSIT.id}/intake`);
    // A plan with no answers redirects straight back to this same page.
    await go(`#/issues/${DEPOSIT.id}/plan`);
    expect(window.location.hash).toBe(`#/issues/${DEPOSIT.id}/intake`);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Build your case.' }),
    ).toHaveFocus();
  });

  it('set a title for each page', async () => {
    render(<App />);
    expect(document.title).toBe(
      'Rage Against the Landlord: San Francisco tenant rights',
    );
    await go(`#/issues/${DEPOSIT.id}`);
    expect(document.title).toBe(`${DEPOSIT.title} – Rage Against the Landlord`);
    await go(`#/issues/${DEPOSIT.id}/intake`);
    expect(document.title).toBe(
      `Build your case: ${DEPOSIT.title} – Rage Against the Landlord`,
    );
    await go('#/issues/nope');
    expect(document.title).toBe('Page not found – Rage Against the Landlord');
  });

  it('keep a translated page title when the language changes', async () => {
    render(
      <I18nProvider initialLocale="en">
        <App />
      </I18nProvider>,
    );
    await go(`#/issues/${DEPOSIT.id}/intake`);
    fireEvent.change(screen.getByRole('combobox', { name: 'Language' }), {
      target: { value: 'es' },
    });
    expect(document.title).toMatch(
      /^Arme su caso: .+ – Rage Against the Landlord$/,
    );
  });
});

describe('skip link', () => {
  it('comes first and moves focus to main without changing the route', async () => {
    render(<App />);
    await go(`#/issues/${DEPOSIT.id}`);
    const skip = screen.getByRole('link', { name: 'Skip to main content' });
    expect(document.querySelector('a, button, input, select')).toBe(skip);
    fireEvent.click(skip);
    expect(screen.getByRole('main')).toHaveFocus();
    expect(window.location.hash).toBe(`#/issues/${DEPOSIT.id}`);
  });
});

describe('intake', () => {
  it('starts fresh when going straight to another guide’s questions', async () => {
    render(<App />);
    await go(`#/issues/${DEPOSIT.id}/intake`);
    fireEvent.change(screen.getByLabelText(/Your full name/), {
      target: { value: 'Pat' },
    });
    // Both guides ask for the tenant's name under the same question id.
    expect(INTEREST.questions.some((q) => q.id === 'tenantName')).toBe(true);
    await go(`#/issues/${INTEREST.id}/intake`);
    expect(
      screen.getByLabelText<HTMLInputElement>(/Your full name/).value,
    ).toBe('');
  });
});

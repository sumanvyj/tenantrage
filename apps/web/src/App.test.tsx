import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  fixtureAnswers,
  fixtureGuidedIssue,
  fixtureInfoIssue,
  fixtureIssues,
  fixturePlans,
  fixtureUrgentIssue,
  generateActionPlan,
  type TenantIssue,
} from '@tenantrage/shared';
import { App } from './App.tsx';
import {
  ActionPlanPage,
  planAsText,
} from './features/resolution/ActionPlanPage.tsx';
import { KEY } from './features/saved/useSaved.ts';
import { en } from './i18n/messages/en.ts';
import { BASE, hrefFor, navigate, parseLocation } from './lib/routing.ts';

const go = (hash: string) =>
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

beforeEach(() => {
  sessionStorage.clear();
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('routes', () => {
  const B = BASE;
  it('reads guides from the path and case steps from the hash', () => {
    expect(parseLocation(B, '')).toEqual({ name: 'home' });
    expect(parseLocation(`${B}index.html`, '')).toEqual({ name: 'home' });
    expect(parseLocation(`${B}issues/a/`, '')).toEqual({
      name: 'issue',
      id: 'a',
    });
    expect(parseLocation(`${B}issues/a`, '#main')).toEqual({
      name: 'issue',
      id: 'a',
    });
    expect(parseLocation(`${B}case/`, '#/issues/a~2/intake')).toEqual({
      name: 'intake',
      id: 'a~2',
    });
    expect(parseLocation(`${B}case/`, '#/issues/a/plan/')).toEqual({
      name: 'plan',
      id: 'a',
    });
    expect(parseLocation(`${B}case/`, '')).toEqual({ name: 'not-found' });
    expect(parseLocation(`${B}nope/`, '')).toEqual({ name: 'not-found' });
  });

  it('keeps case details after the #, and guides on real paths', () => {
    expect(hrefFor({ name: 'home' })).toBe(B);
    expect(hrefFor({ name: 'issue', id: 'a b' })).toBe(`${B}issues/a%20b/`);
    expect(hrefFor({ name: 'plan', id: 'a~2' })).toBe(
      `${B}case/#/issues/a~2/plan`,
    );
    for (const route of [
      { name: 'issue', id: 'x' },
      { name: 'intake', id: 'x~3' },
      { name: 'plan', id: 'x' },
    ] as const) {
      const url = new URL(hrefFor(route), 'https://example.org');
      expect(parseLocation(url.pathname, url.hash)).toEqual(route);
    }
  });
});

describe('App', () => {
  it('lists issues and filters by search', () => {
    render(<App issues={fixtureIssues} />);
    for (const issue of fixtureIssues)
      expect(screen.getAllByText(issue.title).length).toBeGreaterThan(0);

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'parking' },
    });
    expect(screen.getByText('1 matching issue')).toBeInTheDocument();

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'zzzz' },
    });
    expect(screen.getByText('Nothing matches that yet.')).toBeInTheDocument();
  });

  it('walks from an issue to an action plan', async () => {
    render(<App issues={fixtureIssues} />);
    fireEvent.click(screen.getAllByText(fixtureGuidedIssue.title)[0]!);
    expect(`${window.location.pathname}${window.location.hash}`).toBe(
      hrefFor({ name: 'issue', id: fixtureGuidedIssue.id }),
    );
    await go(window.location.hash);

    fireEvent.click(screen.getByRole('button', { name: 'Build your case' }));
    await go(window.location.hash);

    // Required fields are enforced.
    fireEvent.click(screen.getByRole('button', { name: 'Get my action plan' }));
    expect(screen.getByRole('alert')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Your name/), {
      target: { value: 'Pat' },
    });
    fireEvent.change(screen.getByLabelText(/Unit address/), {
      target: { value: '1 Main St' },
    });
    fireEvent.change(screen.getByLabelText(/Date you moved out/), {
      target: { value: '2020-01-01' },
    });
    fireEvent.change(screen.getByLabelText(/Deposit amount/), {
      target: { value: '1000' },
    });
    fireEvent.click(screen.getByRole('radio', { name: 'No' }));
    fireEvent.change(screen.getByLabelText(/agree in writing/), {
      target: { value: 'no' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Get my action plan' }));
    await go(window.location.hash);

    expect(
      screen.getByText('This protection may apply to you'),
    ).toBeInTheDocument();
    const letter = screen.getByLabelText<HTMLTextAreaElement>(
      'Letter to your landlord',
    );
    expect(letter.value).toContain('Pat');
    expect(letter.value).toContain('$1,000.00');
    expect(letter.value).toContain('[Landlord name]');
  });

  it('sends a refreshed plan page back to the questionnaire', async () => {
    render(<App issues={fixtureIssues} />);
    await go(`#/issues/${fixtureGuidedIssue.id}/plan`);
    expect(window.location.hash).toBe(
      `#/issues/${fixtureGuidedIssue.id}/intake`,
    );
  });

  it('has no questionnaire for informational issues', async () => {
    render(<App issues={fixtureIssues} />);
    await go(`#/issues/${fixtureInfoIssue.id}/intake`);
    expect(`${window.location.pathname}${window.location.hash}`).toBe(
      hrefFor({ name: 'issue', id: fixtureInfoIssue.id }),
    );
  });

  it('shows not found for unknown issues', async () => {
    render(<App issues={fixtureIssues} />);
    await go('#/issues/does-not-exist');
    expect(screen.getByText('Page not found')).toBeInTheDocument();
  });
});

describe('a guide that is urgent and guided', () => {
  const urgent: TenantIssue = {
    ...fixtureGuidedIssue,
    urgent: true,
    escalationResources: fixtureUrgentIssue.escalationResources,
  };
  const [help] = urgent.escalationResources;
  const { id } = urgent;
  const title = new RegExp(`^${urgent.title.replace(/[()]/g, '\\$&')} →`);
  const emergency = /If anyone is in danger, get emergency help first/;
  const before = (a: Node, b: Node) =>
    (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

  it('puts help first on the guide, the questions and the plan', async () => {
    sessionStorage.setItem(
      KEY,
      JSON.stringify({
        complaint: '',
        answers: { [id]: { ...fixtureAnswers } },
        fromLetter: {},
      }),
    );
    render(<App issues={[urgent]} />);
    const order = (next: HTMLElement) => {
      const text = screen.getByText(emergency);
      const links = screen.getAllByRole('link', { name: help!.title });
      expect(links).toHaveLength(1);
      expect(before(text, links[0]!)).toBe(true);
      expect(before(links[0]!, next)).toBe(true);
    };

    await go(`#/issues/${id}`);
    order(screen.getByRole('button', { name: 'Build your case' }));
    // Steps that depend on the answers aren't listed yet.
    expect(screen.getByText('Gather your records')).toBeInTheDocument();
    expect(screen.queryByText('Send a request letter')).toBeNull();

    await go(`#/issues/${id}/intake`);
    order(screen.getByLabelText(/Your name/));

    await go(`#/issues/${id}/plan`);
    order(screen.getByText('Next steps'));
    expect(
      screen.getByLabelText<HTMLTextAreaElement>('Letter to your landlord')
        .value,
    ).toContain('Fixture Tenant');
  });

  it('is opened by the complaint box, then its existing case is', async () => {
    render(<App issues={[urgent]} />);
    const complain = async () => {
      fireEvent.change(screen.getByLabelText("What's your landlord doing?"), {
        target: { value: 'They kept my deposit. I moved out October 1.' },
      });
      fireEvent.click(screen.getByRole('button', { name: title }));
      await go(window.location.hash);
    };
    await complain();
    expect(screen.getByText(emergency)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Build your case' }));
    await go(window.location.hash);
    // What the tenant wrote still waits to be confirmed.
    expect(screen.getByText('Use this')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Your name/), {
      target: { value: 'Pat' },
    });

    act(() => navigate({ name: 'home' }));
    await complain();
    expect(window.location.hash).toBe(`#/issues/${id}/intake`);
    expect(screen.getByLabelText(/Your name/)).toHaveValue('Pat');
    expect(screen.getByText(/\(1\)/)).toBeInTheDocument();
  });

  it('copies the plan with the help first', () => {
    const plan = generateActionPlan(urgent, fixtureAnswers, '2026-02-01');
    const text = planAsText(en, urgent, plan, plan.letter!);
    const at = [emergency.source, help!.url, 'NEXT STEPS', 'LETTER'].map((s) =>
      text.indexOf(s),
    );
    expect(at).not.toContain(-1);
    expect(at).toEqual([...at].sort((a, b) => a - b));
    expect(text.split(help!.url)).toHaveLength(2);
  });
});

describe('ActionPlanPage', () => {
  const props = {
    issue: fixtureGuidedIssue,
    onBack: () => {},
    onRestart: () => {},
  };

  it('renders every applicability state', () => {
    for (const plan of Object.values(fixturePlans)) {
      const { unmount } = render(<ActionPlanPage {...props} plan={plan} />);
      expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
      unmount();
    }
  });

  it('falls back to manual copy when the clipboard fails', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    });
    render(
      <ActionPlanPage
        {...props}
        plan={fixturePlans['potentially-applicable']}
      />,
    );
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy letter' }));
    });
    expect(screen.getByText(/press Ctrl\+C/)).toBeInTheDocument();
  });
});

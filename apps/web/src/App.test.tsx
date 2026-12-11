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
  type Locale,
  type TenantIssue,
} from '@tenantrage/shared';
import { App } from './App.tsx';
import {
  ActionPlanPage,
  planAsText,
} from './features/resolution/ActionPlanPage.tsx';
import { KEY } from './features/saved/useSaved.ts';
import { en } from './i18n/messages/en.ts';
import {
  hrefFor,
  inLocale,
  localeFromPath,
  navigate,
  parseLocation,
  type Route,
} from './lib/routing.ts';
import { at, go, here } from './testing.ts';

beforeEach(() => {
  sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('routes', () => {
  const mold = { place: 'CA', slug: 'mold' } as const;
  const sfMold = { place: 'SF', slug: 'mold' } as const;
  const cases: [string, Route, Locale?][] = [
    ['/', { name: 'home' }],
    ['/es/', { name: 'home' }, 'es'],
    ['/california/', { name: 'place', place: 'CA' }],
    ['/california/san-francisco/', { name: 'place', place: 'SF' }],
    ['/california/mold/', { name: 'issue', ...mold }],
    ['/california/san-francisco/mold/', { name: 'issue', ...sfMold }],
    ['/california/mold/#questions', { name: 'intake', ...mold }],
    ['/california/mold/#plan', { name: 'plan', ...mold }],
    ['/california/mold/#plan-2', { name: 'plan', ...mold, n: 2 }],
    [
      '/zh-hant/california/san-francisco/mold/#questions-12',
      { name: 'intake', ...sfMold, n: 12 },
      'zh-Hant',
    ],
  ];

  it.each(cases)('%s both ways', (href, route, locale = 'en') => {
    const { pathname, hash } = new URL(href, 'https://example.org');
    expect(parseLocation(pathname, hash)).toEqual(route);
    expect(localeFromPath(pathname)).toBe(locale);
    expect(hrefFor(route, locale)).toBe(href);
  });

  it('ignores fragments that are not a step of a plan', () => {
    for (const hash of [
      '#main',
      '#plan-1',
      '#plan-0',
      '#plans',
      '#/issues/mold/plan',
    ])
      expect(parseLocation('/california/mold/', hash).name).toBe('issue');
    expect(parseLocation('/', '#plan')).toEqual({ name: 'home' });
    expect(parseLocation('/california/', '#plan').name).toBe('place');
  });

  it.each([
    '/nope/',
    '/issues/mold/',
    '/case/',
    '/san-francisco/mold/',
    '/california/san-francisco/mold/more/',
    '/california/mold/more/',
    '/en/california/',
    '/ES/california/',
  ])('finds nothing at %s', (path) => {
    expect(parseLocation(path, '').name).toBe('not-found');
  });

  it('reads an address with or without its last slash', () => {
    expect(parseLocation('/california/mold', '')).toEqual({
      name: 'issue',
      ...mold,
    });
    expect(parseLocation('/index.html', '')).toEqual({ name: 'home' });
  });

  it('finds the same page in another language', () => {
    expect(inLocale('/california/mold/', 'vi')).toBe('/vi/california/mold/');
    expect(inLocale('/vi/california/mold/', 'zh-Hant')).toBe(
      '/zh-hant/california/mold/',
    );
    expect(inLocale('/vi/', 'en')).toBe('/');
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
    expect(here()).toBe(at(fixtureGuidedIssue));

    fireEvent.click(screen.getByRole('button', { name: 'Make your plan' }));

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

  it('shows the guide for a plan with nothing saved', async () => {
    render(<App issues={fixtureIssues} />);
    await go(at(fixtureGuidedIssue, 'plan'));
    expect(here()).toBe(at(fixtureGuidedIssue));
  });

  it('has no questionnaire for informational issues', async () => {
    render(<App issues={fixtureIssues} />);
    await go(at(fixtureInfoIssue, 'intake'));
    expect(here()).toBe(at(fixtureInfoIssue));
  });

  it('shows not found for unknown issues', async () => {
    render(<App issues={fixtureIssues} />);
    await go('/california/does-not-exist/');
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

    await go(at(urgent));
    order(screen.getByRole('button', { name: 'Make your plan' }));
    // Every step is listed, with or without answers.
    expect(screen.getByText('Gather your records')).toBeInTheDocument();
    expect(screen.getByText('Send a request letter')).toBeInTheDocument();

    await go(at(urgent, 'intake'));
    order(screen.getByLabelText(/Your name/));

    await go(at(urgent, 'plan'));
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
    };
    await complain();
    expect(screen.getByText(emergency)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Make your plan' }));
    // What the tenant wrote still waits to be confirmed.
    expect(screen.getByText('Use this')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Your name/), {
      target: { value: 'Pat' },
    });

    act(() => navigate({ name: 'home' }));
    await complain();
    expect(here()).toBe(at(urgent, 'intake'));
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

import { act, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  fixtureIssues,
  tenantIssues,
  type TenantIssue,
} from '@tenantrage/shared';
import { App } from './App.tsx';
import { CheckedNotice } from './features/discovery/Layout.tsx';
import { freshAsOf } from './lib/disclaimer.ts';
import { hrefFor } from './lib/routing.ts';

const go = (hash: string) =>
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

beforeEach(() => {
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe('App with no visible issues', () => {
  it('shows coming soon instead of empty lists', () => {
    render(<App issues={[]} />);
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
  });
});

describe('checked notice', () => {
  it('replaces the Draft label with the date of the AI check', async () => {
    render(<App issues={fixtureIssues} />);
    expect(screen.queryByText('Draft')).not.toBeInTheDocument();
    const issue = fixtureIssues[0]!;
    await go(`#/issues/${issue.id}`);
    const oldest = issue.sources.map((s) => s.checkedOn).sort()[0]!;
    // Whether this shows as fresh or stale depends on today's date and the
    // last weekly pass; either way it names a check date.
    const asOf = freshAsOf(oldest);
    expect(
      screen.getByText(new RegExp(`checked on (${oldest}|${asOf})`)),
    ).toHaveClass('notice');
  });

  it('says no lawyer has reviewed a freshly checked guide', () => {
    const issue = fixtureIssues[0]!;
    const checkedOn = issue.sources.map((s) => s.checkedOn).sort()[0]!;
    render(<CheckedNotice issue={issue} today={checkedOn} lastPassed={null} />);
    expect(screen.getByText(/No lawyer has reviewed it/)).toBeInTheDocument();
  });
});

describe('stale sources', () => {
  it('warn once the oldest check is over 90 days old', () => {
    const issue = fixtureIssues[0]!;
    const checkedOn = issue.sources.map((s) => s.checkedOn).sort()[0]!;
    const { rerender } = render(
      <CheckedNotice issue={issue} today={checkedOn} lastPassed={null} />,
    );
    expect(screen.getByText(/AI-checked on/)).toBeInTheDocument();
    const later = new Date(`${checkedOn}T12:00:00Z`);
    later.setUTCDate(later.getUTCDate() + 91);
    rerender(
      <CheckedNotice
        issue={issue}
        today={later.toISOString().slice(0, 10)}
        lastPassed={null}
      />,
    );
    expect(screen.getByText(/more than three months ago/)).toBeInTheDocument();
  });
});

describe('weekly quote checks', () => {
  const issue = fixtureIssues[0]!;
  const checkedOn = issue.sources.map((s) => s.checkedOn).sort()[0]!;
  const plusDays = (date: string, n: number) => {
    const d = new Date(`${date}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  };

  it('a recent pass keeps an older guide from going stale', () => {
    const passed = plusDays(checkedOn, 120);
    render(
      <CheckedNotice
        issue={issue}
        today={plusDays(checkedOn, 150)}
        lastPassed={passed}
      />,
    );
    expect(
      screen.getByText(new RegExp(`AI-checked on ${checkedOn}.*${passed}`)),
    ).toHaveClass('notice');
    expect(screen.queryByText(/may be out of date/)).not.toBeInTheDocument();
  });

  it('warns 90 days after the last pass, naming that date', () => {
    const passed = plusDays(checkedOn, 30);
    render(
      <CheckedNotice
        issue={issue}
        today={plusDays(passed, 91)}
        lastPassed={passed}
      />,
    );
    expect(
      screen.getByText(new RegExp(`last checked on ${passed}`)),
    ).toHaveClass('notice-warning');
  });

  it('ignores a pass older than the AI check', () => {
    render(
      <CheckedNotice
        issue={issue}
        today={checkedOn}
        lastPassed={plusDays(checkedOn, -10)}
      />,
    );
    expect(
      screen.getByText(/Every legal quote in this guide was matched/),
    ).not.toHaveTextContent('automatic check');
  });
});

describe('related guides', () => {
  it('links to related issues inside the app', async () => {
    const [a, b] = fixtureIssues;
    render(<App issues={[{ ...a!, relatedIssueIds: [b!.id] }, b!]} />);
    await go(`#/issues/${a!.id}`);
    const link = screen.getByRole('link', { name: b!.title });
    expect(link).toHaveAttribute('href', hrefFor({ name: 'issue', id: b!.id }));
    expect(link).not.toHaveAttribute('target');
  });

  it('skips related issues that are not published', async () => {
    const [a] = fixtureIssues;
    render(<App issues={[{ ...a!, relatedIssueIds: ['missing'] }]} />);
    await go(`#/issues/${a!.id}`);
    expect(screen.queryByText('Related guides')).not.toBeInTheDocument();
  });

  it('every catalog link resolves to a catalog issue', () => {
    const ids = new Set(tenantIssues.map((i) => i.id));
    for (const issue of tenantIssues)
      for (const id of issue.relatedIssueIds ?? []) expect(ids).toContain(id);
  });
});

describe('real catalog', () => {
  it.each(tenantIssues.map((i) => [i.id, i] as const))(
    '%s renders its pages',
    async (_id, issue) => {
      render(<App issues={tenantIssues} />);
      await go(`#/issues/${issue.id}`);
      expect(
        screen.getByRole('heading', { level: 1, name: issue.title }),
      ).toBeInTheDocument();
      if (issue.workflow === 'guided') {
        await go(`#/issues/${issue.id}/intake`);
        for (const q of issue.questions)
          expect(screen.getAllByText(q.label).length).toBeGreaterThan(0);
      }
    },
  );
});

describe('featured section', () => {
  const title = 'Rights you might not know you have';
  const [a, b, c] = fixtureIssues;

  it('is hidden when no issue is featured', () => {
    render(<App issues={fixtureIssues.map(({ featured: _, ...i }) => i)} />);
    expect(screen.queryByText(title)).not.toBeInTheDocument();
  });

  it('lists featured issues by rank, as one-line links to the guide', () => {
    render(
      <App
        issues={[
          { ...a!, featured: { rank: 2, hook: 'Second hook' } },
          { ...b!, featured: { rank: 1, hook: 'First hook' } },
          c!,
        ]}
      />,
    );
    const section = screen.getByText(title).closest('section')!;
    const links = within(section).getAllByRole('link');
    expect(links.map((l) => l.textContent)).toEqual([
      'First hook →',
      'Second hook →',
    ]);
    expect(links[0]).toHaveAttribute(
      'href',
      hrefFor({ name: 'issue', id: b!.id }),
    );
  });
});

describe('the real catalog', () => {
  it('features five lesser-known rights, each with a short hook', () => {
    const featured = tenantIssues
      .filter((i) => i.featured)
      .sort((x, y) => x.featured!.rank - y.featured!.rank);
    expect(featured.map((i) => i.id)).toEqual([
      'deposit-interest-unpaid',
      'deposit-pre-move-out-inspection',
      'decreased-housing-services',
      'sf-no-heat',
      'sf-buyout-offer',
    ]);
    for (const i of featured) expect(i.featured!.hook.length).toBeLessThan(110);
  });
});

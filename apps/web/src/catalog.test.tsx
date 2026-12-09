import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fixtureIssues, tenantIssues, type TenantIssue } from '@ratl/shared';
import { App } from './App.tsx';
import { CheckedNotice } from './features/discovery/Layout.tsx';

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
    expect(screen.getByText(new RegExp(`checked on ${oldest}`))).toHaveClass(
      'notice',
    );
  });

  it('says no lawyer has reviewed a freshly checked guide', () => {
    const issue = fixtureIssues[0]!;
    const checkedOn = issue.sources.map((s) => s.checkedOn).sort()[0]!;
    render(<CheckedNotice issue={issue} today={checkedOn} />);
    expect(screen.getByText(/No lawyer has reviewed it/)).toBeInTheDocument();
  });
});

describe('stale sources', () => {
  it('warn once the oldest check is over 90 days old', () => {
    const issue = fixtureIssues[0]!;
    const checkedOn = issue.sources.map((s) => s.checkedOn).sort()[0]!;
    const { rerender } = render(
      <CheckedNotice issue={issue} today={checkedOn} />,
    );
    expect(screen.getByText(/AI-checked guide/)).toBeInTheDocument();
    const later = new Date(`${checkedOn}T12:00:00Z`);
    later.setUTCDate(later.getUTCDate() + 91);
    rerender(
      <CheckedNotice issue={issue} today={later.toISOString().slice(0, 10)} />,
    );
    expect(screen.getByText(/more than three months ago/)).toBeInTheDocument();
  });
});

describe('related guides', () => {
  it('links to related issues inside the app', async () => {
    const [a, b] = fixtureIssues;
    render(<App issues={[{ ...a!, relatedIssueIds: [b!.id] }, b!]} />);
    await go(`#/issues/${a!.id}`);
    const link = screen.getByRole('link', { name: b!.title });
    expect(link).toHaveAttribute('href', `#/issues/${b!.id}`);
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

  it('is hidden when it would repeat every issue', () => {
    const guided = fixtureIssues.filter((i) => i.workflow === 'guided');
    render(<App issues={guided} />);
    expect(screen.queryByText(title)).not.toBeInTheDocument();
  });

  it('is shown when it is a subset of all issues', () => {
    render(<App issues={fixtureIssues} />);
    expect(screen.getByText(title)).toBeInTheDocument();
  });
});

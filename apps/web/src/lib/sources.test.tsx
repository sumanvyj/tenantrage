import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { tenantIssues, type LegalSource } from '@tenantrage/shared';
import { SourceList } from '../features/discovery/IssueDetailPage.tsx';
import { groupSources } from './sources.ts';

const source = (
  id: string,
  url: string,
  quote: string,
  checkedOn = '2026-12-08',
): LegalSource => ({
  id,
  title: 'Page',
  citation: `Cite ${url}`,
  url,
  quote,
  checkedOn,
  verifiedBy: 'ai-only',
  jurisdiction: 'SF',
});

describe('groupSources', () => {
  it('lists each page once with all its quotes, oldest check first', () => {
    const pages = groupSources([
      source('a', 'https://a.gov', 'one'),
      source('b', 'https://b.gov', 'two'),
      source('c', 'https://a.gov', 'three', '2026-12-01'),
      source('d', 'https://a.gov', 'one'),
    ]);
    expect(pages.map((p) => [p.url, p.quotes, p.checkedOn])).toEqual([
      ['https://a.gov', ['one', 'three'], '2026-12-01'],
      ['https://b.gov', ['two'], '2026-12-08'],
    ]);
  });
});

describe('SourceList', () => {
  it('shows the deposit interest guide as two pages, not thirteen lines', () => {
    const issue = tenantIssues.find((i) => i.id === 'deposit-interest-unpaid')!;
    const { container } = render(<SourceList sources={issue.sources} />);
    const items = container.querySelectorAll('.sources > li');
    expect(items).toHaveLength(groupSources(issue.sources).length);
    expect(items.length).toBeLessThan(issue.sources.length);
    const first = within(items[0] as HTMLElement);
    expect(first.getByText(/What it says \(\d+ quotes\)/)).toBeInTheDocument();
    for (const q of groupSources(issue.sources)[0]!.quotes)
      expect(first.getByText(q)).toBeInTheDocument();
  });

  it('never lists the same page twice for any guide', () => {
    for (const issue of tenantIssues) {
      render(<SourceList sources={issue.sources} />);
      const links = screen
        .getAllByRole('link')
        .map((a) => `${a.getAttribute('href')} ${a.textContent}`);
      expect(new Set(links).size).toBe(links.length);
      document.body.innerHTML = '';
    }
  });
});

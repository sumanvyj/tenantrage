import {
  fixtureGuidedIssue,
  fixtureIssues,
  tenantIssues,
} from '@tenantrage/shared';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from '../../App.tsx';
import { guideRoute, navigate } from '../../lib/routing.ts';
import { KEY } from '../saved/useSaved.ts';

vi.mock('./readLetter.ts', () => ({ readLetter: vi.fn() }));

const ID = fixtureGuidedIssue.id;
const COMPLAINT =
  'I moved out on October 15, 2026 and they still have my $2,400 deposit.';

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.useFakeTimers({ toFake: ['Date'] });
  // Before the 21-day deadline, when a calendar link would be offered.
  vi.setSystemTime(new Date(2026, 9, 20, 12));
});

afterEach(() => {
  vi.useRealTimers();
});

const choose = () => {
  fireEvent.change(screen.getByLabelText("What's your landlord doing?"), {
    target: { value: COMPLAINT },
  });
  fireEvent.click(screen.getByText(/kept my deposit.*→/));
};
const goHome = () => act(() => navigate({ name: 'home' }));
const saved = () => JSON.parse(sessionStorage.getItem(KEY) ?? '{}');

/** Nothing built from a found value is on the page or in storage. */
function expectNothingUsed() {
  expect(saved().answers ?? {}).toEqual({});
  expect(saved().fromLetter ?? {}).toEqual({});
  expect(saved().started ?? {}).toEqual({});
  expect(screen.queryByText(/Your cases/)).toBeNull();
  expect(screen.queryByText('Add deadline to calendar')).toBeNull();
  expect(screen.queryByText(/Nov 5, 2026/)).toBeNull();
}

it('shows no deadline or calendar link from an unconfirmed date', () => {
  const { unmount } = render(<App issues={fixtureIssues} />);
  choose();
  goHome();
  expectNothingUsed();

  // Nor after a refresh.
  unmount();
  render(<App issues={fixtureIssues} />);
  expectNothingUsed();
});

it('shows no plan from an unconfirmed date', () => {
  render(<App issues={fixtureIssues} />);
  choose();
  act(() => navigate({ ...guideRoute(fixtureGuidedIssue), name: 'plan' }));
  expectNothingUsed();
  expect(screen.queryByText(/days left/)).toBeNull();
  // With nothing saved, a plan's address shows its guide.
  expect(screen.getByText('Make your plan')).toBeVisible();
});

it('uses a value once the tenant accepts it, and only that one', () => {
  render(<App issues={fixtureIssues} />);
  choose();
  fireEvent.click(screen.getAllByText('Use this')[0]!);
  expect(saved().answers[ID]).toEqual({ moveOutDate: '2026-10-15' });
  expect(saved().started[ID]).toBe(COMPLAINT);
  goHome();
  expect(screen.getByText('Add deadline to calendar')).toBeVisible();

  // The same words lead to the same case.
  choose();
  expect(Object.keys(saved().answers)).toEqual([ID]);
});

it('keeps what was found out of a different case', () => {
  render(<App issues={fixtureIssues} />);
  choose();
  expect(screen.getAllByText('Use this')).toHaveLength(2);
  goHome();
  // The same case id, but started from the guide's own page.
  act(() => navigate({ ...guideRoute(fixtureGuidedIssue), name: 'intake' }));
  expect(screen.queryByText('Use this')).toBeNull();
  fireEvent.change(screen.getByLabelText(/Your name/), {
    target: { value: 'Alex' },
  });
  expect(saved().answers[ID]).toEqual({ tenantName: 'Alex' });
  expect(saved().started).toEqual({});
});

it('remembers the complaint even if nothing was found in it', () => {
  render(<App issues={fixtureIssues} />);
  const words = 'They kept my deposit and will not answer me.';
  fireEvent.change(screen.getByLabelText("What's your landlord doing?"), {
    target: { value: words },
  });
  fireEvent.click(screen.getByText(/kept my deposit.*→/));
  fireEvent.change(screen.getByLabelText(/Your name/), {
    target: { value: 'Alex' },
  });
  expect(saved().started[ID]).toBe(words);
});

it.each([
  ['Me mudé el 15 de octubre y no me devuelven mi depósito de $2,400.', 2],
  ['我10月15日搬走，房東還沒退還我的$2,400押金。', 2],
  [
    'Lumipat ako noong Oktubre 15 at hindi pa ibinabalik ang deposito kong $2,400.',
    1,
  ],
  [
    'Tôi dọn đi ngày 15 tháng 10 mà chủ nhà vẫn giữ $2,400 tiền cọc của tôi.',
    2,
  ],
])('waits for the tenant to accept what it found in %j', (complaint, n) => {
  const tell = () => {
    fireEvent.change(screen.getByLabelText("What's your landlord doing?"), {
      target: { value: complaint },
    });
    fireEvent.click(screen.getByText(/kept my security deposit.*→/));
    expect(screen.getAllByText('Use this')).toHaveLength(n);
  };
  const { unmount } = render(<App issues={tenantIssues} />);
  tell();
  goHome();
  expectNothingUsed();

  // Nor after coming back later, and starting over.
  unmount();
  render(<App issues={tenantIssues} />);
  expectNothingUsed();
  tell();
  expect(saved().answers ?? {}).toEqual({});
});

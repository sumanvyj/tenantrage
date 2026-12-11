import { fixtureIssues } from '@tenantrage/shared';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { App } from '../../App.tsx';
import { navigate } from '../../lib/routing.ts';

vi.mock('./readLetter.ts', () => ({
  readLetter: async () => ({
    text: 'Dear Alex Rivera,\n\nRe: 100 Example Street, Apt 4\n\nYou moved out and returned your keys on October 15, 2026. We are\nholding your security deposit of $2,400.00.\n\nSincerely,\nJordan Sample',
    pages: [{ file: 'letter.jpg', status: 'read' }],
  }),
}));

const COMPLAINT =
  'There is mold in the bathroom. I moved out Oct 15 and they still have my $2,400 deposit. They locked me out!';

const complaintBox = () => screen.getByLabelText("What's your landlord doing?");

/** Confirms every answer found. */
const useAll = () => {
  for (let b; (b = screen.queryAllByText('Use this')[0]);) fireEvent.click(b);
};

beforeEach(() => {
  sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  // "Oct 15" has no year, so pin today: the deadline must not depend on
  // when the tests run.
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 10, 10, 12));
});

afterEach(() => {
  vi.useRealTimers();
});

it('sorts a dumped complaint and asks the tenant to confirm what it found', async () => {
  render(<App issues={fixtureIssues} />);
  fireEvent.change(complaintBox(), { target: { value: COMPLAINT } });
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent),
  ).toEqual(
    expect.arrayContaining(['Harassment & lockouts', 'Repairs', 'Deposits']),
  );
  fireEvent.click(screen.getByText(/kept my deposit.*→/));

  // The found answers are shown for checking, not turned into a plan.
  await screen.findByText('Check each answer we found');
  expect(screen.getByText('Oct 15, 2026')).toBeInTheDocument();
  expect(screen.getByText(/we assumed 2026/)).toBeInTheDocument();
  expect(screen.getByText('$2,400.00')).toBeInTheDocument();
  expect(screen.queryByText(/The deadline passed/)).not.toBeInTheDocument();
  useAll();

  fireEvent.change(screen.getByLabelText(/^Your name/), {
    target: { value: 'Alex Rivera' },
  });
  fireEvent.change(screen.getByLabelText(/^Unit address/), {
    target: { value: '100 Example Street' },
  });
  fireEvent.click(screen.getByText('Get my action plan'));
  await screen.findByText('The deadline passed 5 days ago.');
});

it('reads a letter photo into the same box', async () => {
  render(<App issues={fixtureIssues} />);
  fireEvent.change(screen.getByLabelText('Add a photo or PDF of a letter'), {
    target: { files: [new File(['x'], 'letter.jpg', { type: 'image/jpeg' })] },
  });
  fireEvent.click(await screen.findByText(/kept my deposit.*→/));
  await screen.findByText('Check each answer we found');
  useAll();
  fireEvent.click(screen.getByText('Get my action plan'));
  await screen.findByText('The deadline passed 5 days ago.');
  expect(screen.getByText('Nov 5, 2026')).toBeInTheDocument();
});

it('keeps the complaint after opening a guide and coming back', async () => {
  render(<App issues={fixtureIssues} />);
  fireEvent.change(complaintBox(), { target: { value: COMPLAINT } });
  fireEvent.click(screen.getByText(/kept my deposit.*→/));
  await screen.findByText('Check each answer we found');
  act(() => navigate({ name: 'home' }));
  await screen.findByText(/kept my deposit.*→/);
  expect(complaintBox()).toHaveValue(COMPLAINT);
  expect(window.location.href).not.toMatch(/mold|deposit|2,400/i);
});

it('announces a short summary once typing pauses, not the whole list', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 10, 10, 12));
  render(<App issues={fixtureIssues} />);
  fireEvent.change(complaintBox(), {
    target: { value: 'There is mold in the bathroom.' },
  });

  // The complaint box's own summary, not the photo button's status.
  const status = document.querySelector('[role="status"].visually-hidden')!;
  expect(status).toHaveTextContent(/^$/);
  act(() => vi.advanceTimersByTime(500));
  fireEvent.change(complaintBox(), { target: { value: COMPLAINT } });
  expect(document.querySelector('[aria-live] blockquote')).toBeNull();
  act(() => vi.advanceTimersByTime(500));
  expect(status).toHaveTextContent(/^$/);
  act(() => vi.advanceTimersByTime(500));
  expect(status).toHaveTextContent(
    'Matched: Harassment & lockouts, Repairs, Deposits',
  );
});

it('opens the Rent Board counselor link in a new tab', () => {
  render(<App issues={fixtureIssues} />);
  // The fixtures have no repairs guide.
  fireEvent.change(complaintBox(), { target: { value: COMPLAINT } });
  const link = screen.getByRole('link', {
    name: 'Talk to a Rent Board counselor',
  });
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noreferrer');
});

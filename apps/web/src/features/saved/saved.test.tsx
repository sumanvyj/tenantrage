import { fixtureGuidedIssue, fixtureIssues } from '@tenantrage/shared';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterAll, beforeEach, expect, it, vi } from 'vitest';
import { App } from '../../App.tsx';
import { hrefFor, todayLocal } from '../../lib/routing.ts';
import { KEY } from './useSaved.ts';

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.location.hash = '#/';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  vi.spyOn(window, 'confirm').mockReturnValue(true);
});

// "Add another case" focuses the complaint box 100 ms later. Let that happen
// before the page is torn down, or it fails the run.
afterAll(() => new Promise((done) => setTimeout(done, 150)));

const box = () =>
  screen.getByLabelText<HTMLTextAreaElement>("What's your landlord doing?");

const moveOut = (daysAgo: number) =>
  new Date(Date.parse(todayLocal()) - daysAgo * 86_400_000)
    .toISOString()
    .slice(0, 10);

const REQUIRED = {
  tenantName: 'Pat',
  unitAddress: '1 Main St',
  depositAmount: 1000,
};

const go = (hash: string) =>
  act(() => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });

const save = (daysAgo: number) =>
  localStorage.setItem(
    KEY,
    JSON.stringify({
      complaint: 'my deposit',
      answers: { [fixtureGuidedIssue.id]: { moveOutDate: moveOut(daysAgo) } },
      fromLetter: {},
    }),
  );

it('survives a refresh, and is saved on the device only when asked', () => {
  const first = render(<App issues={fixtureIssues} />);
  fireEvent.change(box(), { target: { value: 'They kept my deposit' } });
  expect(localStorage.getItem(KEY)).toBeNull();
  first.unmount();

  const second = render(<App issues={fixtureIssues} />);
  expect(box().value).toBe('They kept my deposit');
  fireEvent.click(screen.getByText('Save on this device'));
  expect(sessionStorage.getItem(KEY)).toBeNull();
  second.unmount();

  render(<App issues={fixtureIssues} />);
  expect(box().value).toBe('They kept my deposit');
});

it('shows the deadline on return, with a calendar reminder', () => {
  save(10);
  render(<App issues={fixtureIssues} />);
  // Unconfirmed until every deciding answer is in, so worded conditionally.
  expect(screen.getByText(/your landlord has 11 days left\./i)).toBeVisible();
  expect(
    decodeURIComponent(
      screen.getByText<HTMLAnchorElement>('Add deadline to calendar').href,
    ),
  ).toContain(`DTSTART;VALUE=DATE:${moveOut(-11).replaceAll('-', '')}`);
});

it('deletes everything from any page and goes home', async () => {
  save(40);
  render(<App issues={fixtureIssues} />);
  await go(`#/issues/${fixtureGuidedIssue.id}/intake`);
  fireEvent.click(screen.getByText('Delete everything'));
  expect(`${window.location.pathname}${window.location.hash}`).toBe(
    hrefFor({ name: 'home' }),
  );
  expect(box().value).toBe('');
  expect(screen.getByText(/^Deleted\./)).toBeVisible();
  expect(screen.queryByText(/deadline passed/)).toBeNull();
  expect(localStorage.length + sessionStorage.length).toBe(0);
});

it('keeps half-finished answers', async () => {
  const { unmount } = render(<App issues={fixtureIssues} />);
  await go(`#/issues/${fixtureGuidedIssue.id}/intake`);
  fireEvent.change(screen.getByLabelText(/Your name/), {
    target: { value: 'Alex' },
  });
  unmount();
  render(<App issues={fixtureIssues} />);
  expect(screen.getByLabelText(/Your name/)).toHaveValue('Alex');
});

it('ignores broken saved data', () => {
  localStorage.setItem(KEY, '{"complaint":1}');
  render(<App issues={fixtureIssues} />);
  expect(box().value).toBe('');
});

it('offers to save once there is a plan, and only saves if asked', async () => {
  sessionStorage.setItem(
    KEY,
    JSON.stringify({
      complaint: '',
      answers: {
        [fixtureGuidedIssue.id]: { ...REQUIRED, moveOutDate: moveOut(10) },
      },
      fromLetter: {},
    }),
  );
  render(<App issues={fixtureIssues} />);
  expect(screen.queryByText('Not now')).toBeNull();
  await go(`#/issues/${fixtureGuidedIssue.id}/plan`);
  fireEvent.click(screen.getByText('Not now'));
  expect(screen.queryByText('Not now')).toBeNull();
  expect(localStorage.getItem(KEY)).toBeNull();

  await go('#/');
  await go(`#/issues/${fixtureGuidedIssue.id}/plan`);
  fireEvent.click(screen.getAllByText('Save on this device')[0]!);
  expect(screen.getByText('Saved on this device.')).toBeVisible();
  expect(localStorage.getItem(KEY)).not.toBeNull();
});

it('keeps several cases, even of one problem, and deletes only one', async () => {
  render(<App issues={fixtureIssues} />);
  const start = async (value: string) => {
    fireEvent.change(box(), { target: { value } });
    fireEvent.click(screen.getByText(/kept my deposit.*→/));
    await go(window.location.hash);
    // Absent when these words already have a case.
    const use = screen.queryAllByText('Use this')[0];
    if (use) fireEvent.click(use);
    fireEvent.click(screen.getByText('+ Add another case'));
    await go('#/');
    expect(box().value).toBe('');
  };
  await start('I moved out October 1 and they kept my deposit.');
  await start('I moved out November 1 and they kept my deposit.');
  expect(screen.getByText('Your cases (2)')).toBeVisible();
  expect(screen.getAllByText('Open my plan')).toHaveLength(2);

  // The same words open the same case instead of making a copy.
  await start('I moved out October 1 and they kept my deposit.');
  expect(screen.getByText('Your cases (2)')).toBeVisible();

  fireEvent.click(screen.getAllByText('Delete this case')[0]!);
  expect(screen.getByText('Your cases (1)')).toBeVisible();
  expect(screen.getByText(/November 1/)).toBeVisible();
  expect(sessionStorage.getItem(KEY)).not.toContain('October 1');
});

it('answers a question on the plan for that case only', async () => {
  const id = fixtureGuidedIssue.id;
  const first = { moveOutDate: moveOut(10) };
  localStorage.setItem(
    KEY,
    JSON.stringify({
      complaint: '',
      answers: {
        [id]: first,
        [`${id}~2`]: { ...REQUIRED, moveOutDate: moveOut(40) },
      },
      fromLetter: {},
      started: {},
    }),
  );
  render(<App issues={fixtureIssues} />);
  await go(`#/issues/${id}~2/plan`);
  fireEvent.click(screen.getAllByRole('button', { name: 'No' })[0]!);
  const { answers } = JSON.parse(localStorage.getItem(KEY)!);
  expect(answers[id]).toEqual(first);
  expect(Object.keys(answers[`${id}~2`])).toHaveLength(5);
});

it('still shows a case saved before found answers had to be confirmed', async () => {
  const id = fixtureGuidedIssue.id;
  localStorage.setItem(
    KEY,
    JSON.stringify({
      complaint: 'my deposit',
      answers: { [id]: { moveOutDate: '2026-10-15' } },
      fromLetter: { [id]: ['moveOutDate'] },
    }),
  );
  render(<App issues={fixtureIssues} />);
  await go(`#/issues/${id}/intake`);
  expect(screen.getByText('Oct 15, 2026')).toBeVisible();
  expect(screen.getByText('Change an answer')).toBeVisible();
  expect(screen.queryByText('Use this')).toBeNull();
});

it('opens a case missing a required answer on its questions', async () => {
  const id = fixtureGuidedIssue.id;
  save(10);
  const { unmount } = render(<App issues={fixtureIssues} />);
  await go(`#/issues/${id}/plan`);
  expect(window.location.hash).toBe(`#/issues/${id}/intake`);
  unmount();

  localStorage.setItem(
    KEY,
    JSON.stringify({
      complaint: '',
      answers: { [`${id}~2`]: REQUIRED },
      fromLetter: {},
      started: {},
    }),
  );
  render(<App issues={fixtureIssues} />);
  await go(`#/issues/${id}~2/plan`);
  expect(window.location.hash).toBe(`#/issues/${id}~2/intake`);
});

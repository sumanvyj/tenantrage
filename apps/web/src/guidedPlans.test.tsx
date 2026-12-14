import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LOCALES, tenantIssues, type Answers } from '@tenantrage/shared';
import { App } from './App.tsx';
import { I18nProvider, MESSAGES } from './i18n/I18nProvider.tsx';
import { inLocale, todayLocal } from './lib/routing.ts';
import { at, go } from './testing.ts';

const byId = (id: string) => tenantIssues.find((i) => i.id === id)!;

// Each test fills in a whole questionnaire, or visits five languages.
vi.setConfig({ testTimeout: 15_000 });

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

/** Answers a guide's questions on the page and asks for the plan. */
async function makePlan(id: string, answers: Answers) {
  const issue = byId(id);
  render(<App />);
  await go(at(issue));
  fireEvent.click(screen.getByRole('button', { name: 'Make your plan' }));
  if (issue.cities) fireEvent.click(screen.getByRole('button', { name: 'No' }));
  for (const q of issue.questions) {
    const value = answers[q.id];
    if (value === undefined) continue;
    if (q.type === 'boolean')
      fireEvent.click(
        document.querySelectorAll<HTMLInputElement>(
          `input[type=radio][name="q-${q.id}"]`,
        )[value === 'unsure' ? 2 : value ? 0 : 1]!,
      );
    else
      fireEvent.change(document.getElementById(`q-${q.id}`)!, {
        target: { value },
      });
  }
  fireEvent.click(screen.getByRole('button', { name: 'Get my action plan' }));
  expect(
    screen.getByRole('heading', { level: 1, name: 'Your action plan' }),
  ).toBeVisible();
}

const letter = () =>
  screen.queryByLabelText<HTMLTextAreaElement>('Letter to your landlord')
    ?.value;

async function copiedPlan() {
  const writeText = vi.fn(async (_: string) => {});
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Copy action plan' }));
  await screen.findByText('Action plan copied.');
  return writeText.mock.calls[0]![0];
}

const who = {
  tenantName: 'Pat Doe',
  landlordName: 'Sam Owner',
  unitAddress: '1 Main St, Apt 2',
};

describe('a plan from the questions', () => {
  it('asks about unfair deposit deductions', async () => {
    await makePlan('deposit-unfair-deductions', {
      ...who,
      inCalifornia: true,
      statementReceived: true,
      statementDate: todayLocal(),
      disputedCharges: '$300 carpet cleaning; it was clean',
    });
    expect(letter()).toContain('$300 carpet cleaning; it was clean');
    expect(letter()).toContain('section 1950.5(h)(2)');
    // Left blank, so it's for the tenant to fill in.
    expect(letter()).toContain('[Your current mailing address]');
    expect(
      screen.getByText(/^If you got the list 14 days ago or less:/),
    ).toBeVisible();
    expect(
      screen.getByRole('link', {
        name: 'My landlord kept my security deposit',
      }),
    ).toBeVisible();
    expect(screen.getByText(MESSAGES.en.prompts.title)).toBeVisible();
    expect(await copiedPlan()).toContain(letter());
  });

  it('asks for a move-out inspection', async () => {
    await makePlan('deposit-pre-move-out-inspection', {
      ...who,
      inCalifornia: true,
      movedOut: false,
      endReason: 'tenant-notice',
      availability: 'Weekdays after 5; 555-0100',
    });
    expect(letter()).toContain('Weekdays after 5; 555-0100');
    expect(letter()).toContain('It is not an agreement to move out');
    expect(screen.getByText(MESSAGES.en.prompts.title)).toBeVisible();
    expect(await copiedPlan()).toContain(letter());
  });

  it('sends someone with a 3-day notice or court papers for help instead', async () => {
    await makePlan('deposit-pre-move-out-inspection', {
      ...who,
      inCalifornia: true,
      movedOut: false,
      endReason: 'three-day',
    });
    fireEvent.click(screen.getByRole('button', { name: 'Edit answers' }));
    expect(
      screen.getByRole('option', {
        name: 'I got a 3-day notice or court papers',
      }),
    ).toHaveProperty('selected', true);
    fireEvent.click(screen.getByRole('button', { name: 'Get my action plan' }));
    expect(letter()).toBeUndefined();
    expect(
      screen.getByText(/^A 3-day notice or court papers are urgent/),
    ).toBeVisible();
    // Someone this urgent should be calling for help, not using a chat.
    expect(screen.queryByText(MESSAGES.en.prompts.title)).toBeNull();
    expect(
      screen.getByRole('link', {
        name: 'I got an eviction notice or court papers',
      }),
    ).toBeVisible();
  });
});

describe('an eviction plan', () => {
  it('shows the steps for how the papers came, and no letter', async () => {
    await makePlan('eviction-notice', {
      papers: 'court',
      howServed: 'handed',
      lockedOut: true,
    });
    expect(letter()).toBeUndefined();
    for (const name of [
      'Get qualified help today',
      'If someone handed you the court papers: count 10 court days',
      'If your landlord changed the locks, removed your things or shut off utilities',
    ])
      expect(screen.getByText(name)).toBeVisible();
    expect(
      screen.queryByText('If you got a notice, not court papers'),
    ).toBeNull();
    // Someone this urgent should be calling for help, not using a chat.
    expect(screen.queryByText(MESSAGES.en.prompts.title)).toBeNull();
  });
});

describe('an entry plan', () => {
  it('asks for written notice', async () => {
    await makePlan('entry-without-notice', {
      ...who,
      inCalifornia: true,
      emergency: false,
      consented: false,
      noticeGiven: 'informal',
      outsideHours: 'unsure',
      entryDetails: 'Dec 1, 9 pm, the manager, a text an hour before',
    });
    expect(letter()).toContain('Dec 1, 9 pm, the manager');
    expect(letter()).toContain('allow entry that follows section 1954');
    expect(screen.getByRole('heading', { name: 'Keep a log' })).toBeVisible();
    expect(screen.getByText(MESSAGES.en.prompts.title)).toBeVisible();
    expect(await copiedPlan()).toContain(letter());
  });

  it('drafts nothing when notice was proper', async () => {
    await makePlan('entry-without-notice', {
      ...who,
      inCalifornia: true,
      emergency: false,
      consented: false,
      noticeGiven: 'written-ok',
      outsideHours: false,
      entryDetails: 'Dec 1 at noon',
    });
    expect(letter()).toBeUndefined();
    expect(screen.getByRole('heading', { name: 'Keep a log' })).toBeVisible();
  });

  it('adds San Francisco’s rule on refusing entry', async () => {
    render(<App />);
    await go('/california/san-francisco/entry-without-notice/');
    for (const { title } of byId('entry-without-notice').cities!.SF!.steps)
      expect(screen.getByText(title)).toBeVisible();
  });
});

describe('guides with a plan list every step too', () => {
  const guided = tenantIssues.filter((i) => i.workflow === 'guided');
  it.each(guided.map((i) => [i.id, i] as const))('%s', async (_, issue) => {
    const conditional = issue.actionSteps.some((s) => s.when?.length);
    for (const locale of LOCALES) {
      const t = MESSAGES[locale];
      const path = inLocale(at(issue), locale);
      const { unmount } = render(
        <I18nProvider initialLocale={locale}>
          <App />
        </I18nProvider>,
      );
      await go(path);
      const steps = issue.translations![locale as 'es']?.actionSteps;
      for (const [i, step] of issue.actionSteps.entries())
        expect(screen.getByText(steps?.[i]?.title ?? step.title)).toBeVisible();
      expect(screen.queryAllByText(t.detail.planSteps)).toHaveLength(
        conditional ? 1 : 0,
      );
      expect(screen.getByText(t.detail.evidenceTitle)).toBeVisible();
      for (const r of issue.escalationResources)
        expect(
          document.querySelector(`main a[href="${r.url}"]`),
          r.title,
        ).toBeVisible();
      expect(
        screen.getByText(
          issue.letterTemplate
            ? t.detail.buildText
            : t.detail.buildTextNoLetter,
        ),
      ).toBeVisible();
      // The prompts are on the plan.
      expect(screen.queryByText(t.prompts.title)).toBeNull();
      unmount();
    }
  });
});

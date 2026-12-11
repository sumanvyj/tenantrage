import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  fixtureGuidedIssue,
  tenantIssues,
  UNSURE,
  type Answers,
} from '@tenantrage/shared';
import { I18nProvider } from '../../i18n/I18nProvider.tsx';
import { en } from '../../i18n/messages/en.ts';
import { es } from '../../i18n/messages/es.ts';
import { todayLocal } from '../../lib/routing.ts';
import { formatAnswer, formatDate } from '../reader/format.ts';
import { fieldError, IntakePage } from './IntakePage.tsx';

vi.mock('../reader/readLetter.ts', () => ({
  readLetter: async () => ({
    text: 'Dear Alex Rivera,\n\nRe: 100 Example Street, Apt 4\n\nYou moved out and returned your keys on October 15, 2026. We are\nholding your security deposit of $2,400.00.\n\nSincerely,\nJordan Sample',
    pages: [],
  }),
}));

const DEPOSIT = tenantIssues.find((i) => i.id === 'deposit-not-returned')!;
const question = (id: string) => DEPOSIT.questions.find((q) => q.id === id)!;

const REQUIRED: Answers = {
  tenantName: 'Pat',
  unitAddress: '1 Main St',
  moveOutDate: '2026-10-15',
};

function renderIntake(
  props: Partial<Parameters<typeof IntakePage>[0]> = {},
  locale: 'en' | 'es' = 'en',
) {
  const onSubmit = vi.fn();
  render(
    <I18nProvider initialLocale={locale}>
      <IntakePage
        issue={DEPOSIT}
        initialAnswers={{}}
        onBack={() => {}}
        onSubmit={onSubmit}
        {...props}
      />
    </I18nProvider>,
  );
  return { onSubmit };
}

const submit = () =>
  fireEvent.click(screen.getByRole('button', { name: 'Get my action plan' }));

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

describe('showing answers from a letter', () => {
  it('says "Not sure" instead of "Invalid Date"', () => {
    const moveOut = question('moveOutDate');
    expect(formatAnswer(moveOut, UNSURE, 'en', en.intake)).toBe('Not sure');
    expect(formatAnswer(moveOut, UNSURE, 'es', es.intake)).toBe(
      'No estoy seguro/a',
    );

    renderIntake({
      initialAnswers: { moveOutDate: UNSURE },
      initialFromLetter: ['moveOutDate'],
    });
    const found = screen.getByRole('list');
    expect(found).toHaveTextContent('Not sure');
    expect(found).not.toHaveTextContent('Invalid Date');
  });

  it('shows impossible dates as written instead of rolling them over', () => {
    expect(formatDate('2026-02-29')).toBe('2026-02-29');
    expect(formatDate('2026-02-28')).toBe('Feb 28, 2026');
    expect(formatDate('2024-02-29')).toBe('Feb 29, 2024');
  });

  it('only offers answers the tenant has not given', async () => {
    renderIntake();
    fireEvent.change(screen.getByLabelText(/Security deposit amount/), {
      target: { value: '999' },
    });
    fireEvent.change(screen.getByLabelText('Add a photo or PDF'), {
      target: {
        files: [new File(['x'], 'letter.jpg', { type: 'image/jpeg' })],
      },
    });
    const found = await screen.findByRole('list');
    expect(screen.getByLabelText(/Date you moved out/)).toHaveValue('');
    expect(found).toHaveTextContent(question('moveOutDate').label);
    expect(found).not.toHaveTextContent(question('depositAmount').label);
    expect(
      screen.getByLabelText<HTMLInputElement>(/Security deposit amount/).value,
    ).toBe('999');
  });
});

describe('answers found in a letter', () => {
  const FOUND = [
    { questionId: 'moveOutDate', value: '2026-10-15', excerpt: 'Out 10/15.' },
    { questionId: 'depositAmount', value: 2400, excerpt: 'Kept $2,400.' },
  ];
  const paste = (text: string) => {
    fireEvent.change(screen.getByLabelText('Text of the letter'), {
      target: { value: text },
    });
    fireEvent.click(screen.getByText('Find answers'));
  };

  it('are used only once accepted', () => {
    const onChange = vi.fn();
    renderIntake({ initialCandidates: FOUND, onChange });
    expect(screen.getByText('“Out 10/15.”')).toBeVisible();
    expect(onChange).toHaveBeenLastCalledWith({}, []);

    fireEvent.click(screen.getAllByText('Use this')[0]!);
    expect(onChange).toHaveBeenLastCalledWith({ moveOutDate: '2026-10-15' }, [
      'moveOutDate',
    ]);
    expect(screen.getAllByText('Use this')).toHaveLength(1);
    // The next one to check, but not its button.
    expect(document.activeElement).toHaveTextContent('Kept $2,400.');
    expect(document.activeElement?.tagName).toBe('LI');

    fireEvent.click(screen.getByText('Use this'));
    expect(document.activeElement).toHaveTextContent('Does it look right?');
  });

  it('leave the field empty when not right', () => {
    const onChange = vi.fn();
    renderIntake({ initialCandidates: FOUND, onChange });
    fireEvent.click(screen.getAllByText('Not right')[0]!);
    const field = screen.getByLabelText(/Date you moved out/);
    expect(field).toHaveFocus();
    expect(field).toHaveValue('');
    expect(screen.queryByText('“Out 10/15.”')).toBeNull();
    expect(onChange).toHaveBeenLastCalledWith({}, []);
  });

  it('are dropped when the tenant answers the question', () => {
    renderIntake({ initialCandidates: FOUND });
    fireEvent.change(screen.getByLabelText(/Security deposit amount/), {
      target: { value: '999' },
    });
    expect(screen.queryByText('“Kept $2,400.”')).toBeNull();
    expect(screen.getByText('“Out 10/15.”')).toBeVisible();
  });

  it('are added to by another letter, never replaced', () => {
    const onChange = vi.fn();
    renderIntake({
      initialAnswers: { moveOutDate: '2026-10-01' },
      initialFromLetter: ['moveOutDate'],
      initialCandidates: FOUND,
      onChange,
    });
    // Already answered, so not offered.
    expect(screen.getAllByText('Use this')).toHaveLength(1);
    paste(
      'Dear Alex Rivera,\n\nYou moved out on October 15, 2026. Your deposit was $2,400.',
    );
    expect(screen.getAllByText('Use this')).toHaveLength(2);
    fireEvent.click(screen.getAllByText('Use this')[1]!);
    expect(onChange).toHaveBeenLastCalledWith(
      { moveOutDate: '2026-10-01', tenantName: 'Alex Rivera' },
      ['moveOutDate', 'tenantName'],
    );
    paste('Nothing here');
    expect(screen.getByText(/find any new answers/)).toBeInTheDocument();
  });
});

describe('answer checks', () => {
  it('reject a negative amount', () => {
    const { onSubmit } = renderIntake({
      initialAnswers: { ...REQUIRED, depositAmount: -500 },
    });
    submit();
    expect(onSubmit).not.toHaveBeenCalled();
    const amount = screen.getByLabelText(/Security deposit amount/);
    expect(amount).toHaveFocus();
    expect(amount).toHaveAccessibleDescription(
      expect.stringContaining('Enter an amount of $0 or more.'),
    );
  });

  it('reject two-digit years, impossible dates and future dates', () => {
    const moveOut = question('moveOutDate');
    const today = '2026-12-08';
    expect(fieldError(moveOut, '0026-10-15', today)).toBe('invalidDate');
    expect(fieldError(moveOut, '1899-12-31', today)).toBe('invalidDate');
    expect(fieldError(moveOut, '2026-02-29', today)).toBe('invalidDate');
    expect(fieldError(moveOut, '2026-12-09', today)).toBe('futureDate');
    expect(fieldError(moveOut, '2026-12-08', today)).toBeUndefined();
    expect(fieldError(moveOut, UNSURE, today)).toBeUndefined();
  });

  it('show the date problem on the field', () => {
    const { onSubmit } = renderIntake({
      initialAnswers: { ...REQUIRED, moveOutDate: '0026-10-15' },
    });
    submit();
    expect(onSubmit).not.toHaveBeenCalled();
    const date = screen.getByLabelText(/Date you moved out/);
    expect(date).toHaveFocus();
    expect(date).toHaveAccessibleDescription(
      expect.stringContaining('four-digit year'),
    );
  });

  it('cap every catalog date question at today', () => {
    const dated = tenantIssues.filter(
      (i) =>
        i.workflow === 'guided' && i.questions.some((q) => q.type === 'date'),
    );
    expect(dated.length).toBeGreaterThan(0);
    for (const issue of dated) {
      const { unmount } = render(
        <IntakePage
          issue={issue}
          initialAnswers={{}}
          onBack={() => {}}
          onSubmit={() => {}}
        />,
      );
      for (const q of issue.questions.filter((q) => q.type === 'date'))
        expect(document.getElementById(`q-${q.id}`)).toHaveAttribute(
          'max',
          todayLocal(),
        );
      unmount();
    }
  });
});

describe('errors for assistive technology', () => {
  it('link the error text and mark the field invalid and required', () => {
    renderIntake();
    const name = screen.getByLabelText(/Your full name/);
    expect(name).toHaveAttribute('aria-required', 'true');
    expect(name).not.toHaveAttribute('aria-invalid');
    submit();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription('Please answer this question.');
  });

  it('name the radio group and link its error', () => {
    render(
      <IntakePage
        issue={{
          ...fixtureGuidedIssue,
          questions: fixtureGuidedIssue.questions.map((q) =>
            q.id === 'receivedAnything' ? { ...q, required: true } : q,
          ),
        }}
        initialAnswers={{}}
        onBack={() => {}}
        onSubmit={() => {}}
      />,
    );
    const group = screen.getByRole('radiogroup', {
      name: /Have you received a refund/,
    });
    expect(group).toHaveAttribute('aria-required', 'true');
    submit();
    expect(group).toHaveAttribute('aria-invalid', 'true');
    expect(group).toHaveAccessibleDescription('Please answer this question.');
  });

  it('open "Change an answer" to focus a missing answer inside it', () => {
    renderIntake({
      initialAnswers: { moveOutDate: '2026-10-15' },
      initialFromLetter: ['moveOutDate', 'tenantName'],
    });
    const details = screen
      .getByText('Change an answer')
      .closest('details') as HTMLDetailsElement;
    expect(details.open).toBe(false);
    // Browsers ignore focus() on a field inside a closed <details> (jsdom
    // doesn't), so check it was open at the moment focus() ran.
    const openWhenFocused: boolean[] = [];
    const focus = HTMLElement.prototype.focus;
    vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(function (
      this: HTMLElement,
    ) {
      if (details.contains(this)) openWhenFocused.push(details.open);
      focus.call(this);
    });
    submit();
    expect(openWhenFocused).toEqual([true]);
    expect(details.open).toBe(true);
    expect(within(details).getByLabelText(/Your full name/)).toHaveFocus();
  });

  it('reopen "Change an answer" if it was closed again', () => {
    renderIntake({
      initialAnswers: { moveOutDate: '2026-10-15' },
      initialFromLetter: ['moveOutDate', 'tenantName'],
    });
    const details = screen
      .getByText('Change an answer')
      .closest('details') as HTMLDetailsElement;
    submit();
    details.open = false;
    submit();
    expect(details.open).toBe(true);
    expect(within(details).getByLabelText(/Your full name/)).toHaveFocus();
  });
});

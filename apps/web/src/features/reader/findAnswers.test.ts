import { describe, expect, it } from 'vitest';
import { tenantIssues, type Question } from '@tenantrage/shared';
import { findAnswers } from './findAnswers.ts';

const LETTER = `Bayview Example Properties
November 20, 2026

Dear Alex Rivera,

Re: 100 Example Street, Apt 4

You vacated the unit on October 15, 2026. Your security deposit was $2,400.00.
We deducted $1,550.00 for painting and cleaning.

Sincerely,
Jordan Sample`;

const q = (id: string, label: string, type: Question['type']): Question => ({
  id,
  label,
  type,
});

const questions = [
  q('tenantName', 'Your name', 'text'),
  q('landlordName', 'Landlord name', 'text'),
  q('unitAddress', 'Unit address', 'text'),
  q('moveOutDate', 'Date you moved out and returned keys', 'date'),
  q('depositAmount', 'Deposit amount', 'number'),
  q('receivedAnything', 'Have you received a refund?', 'boolean'),
];

const values = (text: string) =>
  Object.fromEntries(
    findAnswers(text, questions).map((f) => [f.questionId, f.value]),
  );

describe('findAnswers', () => {
  it('copies the facts from a letter and leaves yes/no questions alone', () => {
    expect(values(LETTER)).toEqual({
      tenantName: 'Alex Rivera',
      landlordName: 'Jordan Sample',
      unitAddress: '100 Example Street, Apt 4',
      moveOutDate: '2026-10-15',
      depositAmount: 2400,
    });
  });

  it('does not use a date or amount about something else', () => {
    expect(
      values('Rent of $3,000 is due. This notice is dated 11/20/2026.'),
    ).toEqual({});
  });
});

describe('findAnswers when the text is unclear', () => {
  const TODAY = '2026-12-08';
  const find = (text: string) => findAnswers(text, questions, TODAY);
  const found = (text: string) =>
    Object.fromEntries(find(text).map((f) => [f.questionId, f.value]));

  it('does not look across a blank line', () => {
    expect(found('Deposit details\n\n$95 cleaning fee')).toEqual({});
    expect(found('Deposit details\r\n \r\n$95 cleaning fee')).toEqual({});
    expect(found('I moved out on October\n\n15 people came.')).toEqual({});
    expect(found('Your deposit\nwas $950.')).toEqual({ depositAmount: 950 });
  });

  it('skips a misread date instead of assuming a year', () => {
    expect(found('You moved out January 5. 2027')).toEqual({});
    expect(found('You moved out on January 5,2026.')).toEqual({});
    expect(found('I moved out October 15. They kept $2,400.')).toEqual({
      moveOutDate: '2026-10-15',
    });
  });

  it('skips a misread amount', () => {
    for (const amount of [
      '$2.150.00',
      '$2.150',
      '$3,250 75',
      '$2,150,00',
      '$24,00',
    ])
      expect(found(`Your deposit was ${amount}.`)).toEqual({});
    // Nor does the next figure take its place.
    expect(found('Your deposit of $3,250 75 less $95')).toEqual({});
    expect(found('Your deposit was $2,400, and')).toEqual({
      depositAmount: 2400,
    });
  });

  it('offers neither of two values that fit equally well', () => {
    expect(found('Your deposit was $2,400. Your deposit was $2,600.')).toEqual(
      {},
    );
    expect(
      found('I moved out on October 15, 2026. I moved out on Oct 17, 2026.'),
    ).toEqual({});
    expect(
      found('Your deposit was $2,400. Your deposit was $2,400.00.'),
    ).toEqual({ depositAmount: 2400 });
  });

  it('skips the address when there are two', () => {
    expect(found('500 Office Avenue\n\nRe: 100 Example Street, Apt 4')).toEqual(
      {},
    );
    // The same address, once without its unit.
    expect(
      found('100 Example Street\n\nRe: 100 Example Street, Apt 4'),
    ).toEqual({ unitAddress: '100 Example Street, Apt 4' });
  });

  it('gives the sentence each value came from', () => {
    const excerpts = Object.fromEntries(
      find(LETTER).map((f) => [f.questionId, f.excerpt]),
    );
    expect(excerpts).toEqual({
      tenantName: 'Dear Alex Rivera,',
      landlordName: 'Sincerely, Jordan Sample',
      unitAddress: 'Re: 100 Example Street, Apt 4',
      moveOutDate: 'You vacated the unit on October 15, 2026.',
      depositAmount: 'Your security deposit was $2,400.00.',
    });
    const [long] = find(
      `${'and so on '.repeat(30)}your deposit was $2,400 ${'and so on '.repeat(30)}`,
    );
    expect(long!.excerpt).toContain('your deposit was $2,400');
    expect(long!.excerpt.length).toBeLessThanOrEqual(142);
  });

  it('says when it assumed the year', () => {
    expect(find('I moved out Oct 15.')[0]?.assumedYear).toBe(2026);
    expect(find('I moved out Dec 20.')[0]?.assumedYear).toBe(2025);
    expect(find('I moved out Oct 15, 2026.')[0]).not.toHaveProperty(
      'assumedYear',
    );
  });
});

describe('findAnswers with the real deposit guide', () => {
  const deposit = tenantIssues.find((i) => i.id === 'deposit-not-returned')!;
  const TODAY = '2026-12-08';
  const found = (text: string) =>
    Object.fromEntries(
      findAnswers(text, deposit.questions, TODAY).map((f) => [
        f.questionId,
        f.value,
      ]),
    );

  it('gives one dollar figure to one question', () => {
    expect(found('They still have my $2,400 deposit.')).toEqual({
      depositAmount: 2400,
    });
    expect(found('We refunded your deposit of $500.')).toEqual({
      returnedAmount: 500,
    });
  });

  it('keeps both amounts when the letter gives both', () => {
    expect(
      found(
        'Your security deposit was $2,400. We have enclosed a check for $850.',
      ),
    ).toEqual({ depositAmount: 2400, returnedAmount: 850 });
  });

  it('does not treat an instruction or a notice as the move-out date', () => {
    expect(found('Please vacate on January 15.')).toEqual({});
    expect(found('You must move out by January 15, 2027.')).toEqual({});
    expect(
      found('I gave notice on September 1 that I would move out.'),
    ).toEqual({});
    expect(
      found(
        'The landlord returned only $500 of my deposit on November 20. I moved out in October.',
      ),
    ).toEqual({ returnedAmount: 500 });
  });

  it('still finds a move-out date written as an event', () => {
    expect(
      found('You moved out and returned your keys on October 15, 2026.'),
    ).toEqual({ moveOutDate: '2026-10-15' });
    expect(found('I vacated the unit on 10/15/2026.')).toEqual({
      moveOutDate: '2026-10-15',
    });
  });

  it('skips dates that are not on the calendar or are in the future', () => {
    expect(found('I moved out Feb 29.')).toEqual({});
    expect(found('I moved out on February 31, 2026.')).toEqual({});
    expect(found('I moved out on 13/01/2026.')).toEqual({});
    expect(found('I moved out on December 20, 2026.')).toEqual({});
    expect(found('I moved out on Feb 29, 2024.')).toEqual({
      moveOutDate: '2024-02-29',
    });
  });
});

describe('findAnswers with the deductions guide', () => {
  const { questions } = tenantIssues.find(
    (i) => i.id === 'deposit-unfair-deductions',
  )!;

  // It asks when the list arrived, which the list itself can't say.
  it('never takes a date from the list of charges', () => {
    const found = findAnswers(
      `Itemized statement of deposit deductions
Date: November 20, 2026
You received this list on 11/21/2026. Date received: December 1, 2026.
Carpet cleaning $300.00. Paint $150.00.`,
      questions,
      '2026-12-11',
    );
    expect(found).toEqual([]);
  });
});

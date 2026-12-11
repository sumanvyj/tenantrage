// Made-up landlord letters, with what a reader should find in them. The names
// and addresses are invented. The same seed always gives the same letters.

export interface Letter {
  kind: string;
  /** The HTML of each page. */
  pages: string[];
  /** Every date and amount, as written. */
  values: string[];
  /**
   * What the deposit guide's questions should find, by question id. It's the
   * guide for every letter, so most should find little in the other kinds.
   */
  answers: Record<string, string | number>;
}

const FONTS = ['Times New Roman', 'Arial', 'Courier New', 'Georgia'];
const MONTHS =
  'January February March April May June July August September October November December'.split(
    ' ',
  );

/** Numbers from 0 to 1 that look random but repeat for a seed (mulberry32). */
export function seeded(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

const TENANT = 'Alex Rivera';
const LANDLORD = 'Jordan Sample';
const HOME = '100 Example Street, Apt 4';
const OFFICE = '200 Placeholder Avenue, Suite 300';

const p = (text: string) => `<p>${text}</p>`;
const rows = (cells: string[][]) =>
  `<table>${cells.map((r) => `<tr>${r.map((c) => `<td>${c}`).join('')}`).join('')}</table>`;
const sign = p('Sincerely,') + p(LANDLORD);

type Kind = (write: {
  /** Writes a date, and gives it as an answer would be. */
  date: () => { text: string; iso: string };
  money: (low: number, high: number) => { text: string; amount: number };
}) => Pick<Letter, 'pages' | 'answers'>;

const address = (date: string) =>
  p(date) + p(`${TENANT}<br>${HOME}<br>San Francisco, CA 94100`);
const dear = p(`Dear ${TENANT},`);
const people = { tenantName: TENANT, landlordName: LANDLORD };

const KINDS: Record<string, Kind> = {
  deposit({ date, money }) {
    const [today, out] = [date(), date()];
    const deposit = money(1500, 5000);
    const charges = [
      ['Carpet cleaning', money(80, 400).text],
      ['Painting the living room and hallway', money(150, 900).text],
      ['Repair of bathroom door', money(40, 300).text],
      ['General cleaning (6 hours)', money(120, 480).text],
    ];
    const refund = money(10, 1500);
    return {
      pages: [
        address(today.text) +
          p('<b>Re: Security Deposit Itemization</b>') +
          dear +
          p(
            `You moved out and returned your keys on ${out.text}. We received a security deposit of ${deposit.text} at the start of your tenancy. The following charges apply:`,
          ) +
          rows(charges) +
          p(
            `Enclosed is a check refunding the balance of ${refund.text}. If you have questions, contact our office.`,
          ) +
          sign,
      ],
      answers: {
        ...people,
        unitAddress: HOME,
        moveOutDate: out.iso,
        depositAmount: deposit.amount,
        returnedAmount: refund.amount,
      },
    };
  },
  increase: ({ date, money }) => ({
    pages: [
      address(date().text) +
        p('<b>NOTICE OF CHANGE IN TERMS OF TENANCY</b>') +
        dear +
        p(
          `You are hereby notified that, effective ${date().text}, your monthly rent will be increased from ${money(1800, 3500).text} to ${money(1900, 3900).text}. Your last rent increase took effect on ${date().text}. A late fee of ${money(25, 95).text} applies to rent received after the 5th.`,
        ) +
        p('All other terms of your tenancy remain unchanged.') +
        sign,
    ],
    answers: { ...people, unitAddress: HOME },
  }),
  payOrQuit: ({ date, money }) => ({
    pages: [
      p('<b>THREE-DAY NOTICE TO PAY RENT OR QUIT</b>') +
        p(`TO: ${TENANT} and all other occupants in possession of ${HOME}`) +
        p(
          `WITHIN THREE (3) DAYS after service of this notice, you are required to pay the rent now due in the amount of ${money(1500, 9000).text}, itemized as follows:`,
        ) +
        rows(
          [1, 2, 3].map(() => [
            `Rent due ${date().text}`,
            money(1500, 3500).text,
          ]),
        ) +
        p(
          `or to quit and deliver up possession of the premises. Payment may be made to ${LANDLORD}, Monday through Friday, 9:00 a.m. to 5:00 p.m.`,
        ) +
        p(`Dated: ${date().text}`),
    ],
    answers: { unitAddress: HOME },
  }),
  entry: ({ date, money }) => ({
    pages: [
      address(date().text) +
        p('<b>NOTICE OF INTENT TO ENTER DWELLING UNIT</b>') +
        dear +
        p(
          `The owner's agent will enter your unit on ${date().text} between 10:00 a.m. and 2:00 p.m. to make necessary repairs to the kitchen plumbing. A previous inspection took place on ${date().text}. A missed-appointment fee of ${money(50, 150).text} may apply.`,
        ) +
        sign,
    ],
    answers: { ...people, unitAddress: HOME },
  }),
  ledger({ date, money }) {
    const deposit = money(1500, 5000);
    return {
      pages: [
        address(date().text) +
          p('<b>TENANT LEDGER</b>') +
          rows([
            ['Date', 'Description', 'Charge', 'Balance'],
            ...['Rent', 'Late fee', 'Payment', 'Rent', 'Utilities'].map((d) => [
              date().text,
              d,
              money(50, 3500).text,
              money(50, 9000).text,
            ]),
          ]) +
          p(`Security deposit held: ${deposit.text}`),
      ],
      answers: { unitAddress: HOME, depositAmount: deposit.amount },
    };
  },
  // The office's address comes first, beside the tenant's.
  letterhead({ date, money }) {
    const out = date();
    const deposit = money(1500, 5000);
    return {
      pages: [
        `<div style="display:flex;gap:40px"><div style="flex:1">${p(`<b>Example Property Office</b><br>${OFFICE}<br>San Francisco, CA 94100`)}</div><div style="flex:1">${address(date().text)}</div></div>` +
          dear +
          p(
            `Our records show you vacated the unit on ${out.text}. Your deposit of ${deposit.text} is being reviewed.`,
          ) +
          sign,
      ],
      answers: {
        ...people,
        unitAddress: HOME,
        moveOutDate: out.iso,
        depositAmount: deposit.amount,
      },
    };
  },
  threePages({ date, money }) {
    const out = date();
    const deposit = money(1500, 5000);
    const refund = money(10, 1500);
    return {
      pages: [
        address(date().text) +
          dear +
          p(
            'This notice explains what we are doing with the money we hold for you. Please read all three pages, and keep them somewhere safe.',
          ),
        p('<b>Page 2 of 3</b>') +
          p(
            `You moved out on ${out.text}. Your security deposit was ${deposit.text}.`,
          ) +
          p(`We charged ${money(80, 900).text} for cleaning and painting.`),
        p('<b>Page 3 of 3</b>') +
          p(
            `A refund of ${refund.text} is on its way to you. Please let our office know if it does not arrive.`,
          ) +
          sign,
      ],
      answers: {
        ...people,
        unitAddress: HOME,
        moveOutDate: out.iso,
        depositAmount: deposit.amount,
        returnedAmount: refund.amount,
      },
    };
  },
};

/** One letter of each kind in each font. */
export function letters(random: () => number): Letter[] {
  const between = (low: number, high: number) =>
    low + Math.floor(random() * (high - low + 1));
  return FONTS.flatMap((font) =>
    Object.entries(KINDS).map(([kind, write]) => {
      const values: string[] = [];
      const numeric = random() < 0.3;
      const { pages, answers } = write({
        date() {
          const [m, d] = [between(1, 12), between(1, 28)];
          const text = numeric
            ? `${m}/${d}/2025`
            : `${MONTHS[m - 1]} ${d}, 2025`;
          values.push(text);
          const pad = (n: number) => String(n).padStart(2, '0');
          return { text, iso: `2025-${pad(m)}-${pad(d)}` };
        },
        money(low, high) {
          const cents = [0, 0, 50, 75, between(1, 99)][between(0, 4)]!;
          const amount = between(low, high) + cents / 100;
          const text = amount.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          });
          values.push(text);
          return { text, amount };
        },
      });
      const size = between(10, 12);
      const styled = pages.map(
        (html) =>
          `<div class="page" style="font:${size}pt/1.35 '${font}'">${html}</div>`,
      );
      return { kind, pages: styled, values, answers };
    }),
  );
}

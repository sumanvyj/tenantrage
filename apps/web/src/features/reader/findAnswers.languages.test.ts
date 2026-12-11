import { tenantIssues } from '@tenantrage/shared';
import { describe, expect, it } from 'vitest';
import { en } from '../../i18n/messages/en.ts';
import { es } from '../../i18n/messages/es.ts';
import { fil } from '../../i18n/messages/fil.ts';
import { vi } from '../../i18n/messages/vi.ts';
import { zhHant } from '../../i18n/messages/zh-Hant.ts';
import { findAnswers } from './findAnswers.ts';

const TODAY = '2026-12-08';
const { questions } = tenantIssues.find(
  (i) => i.id === 'deposit-not-returned',
)!;
const found = (text: string) =>
  Object.fromEntries(
    findAnswers(text, questions, TODAY).map((f) => [f.questionId, f.value]),
  );
const moved = (text: string) => found(text).moveOutDate;

describe('findAnswers in other languages', () => {
  it.each(Object.entries({ en, es, fil, vi, zhHant }))(
    'finds both facts in the example under the %s complaint box',
    (_, messages) => {
      expect(found(messages.reader.complaintPlaceholder)).toEqual({
        moveOutDate: '2026-10-15',
        depositAmount: 2400,
      });
    },
  );

  it.each([
    'I moved out on the 15th of October.',
    'Me mudé el 15 de octubre de 2026.',
    'Desocupé el apartamento octubre 15.',
    'ME MUDE EL 15 OCTUBRE 2026',
    'Me mudé el 15/10/2026.',
    'Entregué las llaves el 10/15/2026.',
    'Lumipat ako noong ika-15 ng Oktubre.',
    'Umalis kami noong Oktubre 15, 2026.',
    'Nag-move out ako nung Oct 15.',
    'Nag-move out ako 10/15/2026.',
    '我2026年10月15日搬走了',
    '我十月十五號搬走',
    '我哋喺10月15號搬咗',
    '10月15日我退租，还了钥匙。',
    'Tôi dọn đi ngày 15 tháng 10 năm 2026.',
    'toi don di ngay 15 thang 10',
    'Tôi trả nhà ngày 15/10/2026.',
    'Tôi dọn ra ngày 15/10.',
  ])('reads the date in %j', (text) => {
    expect(moved(text)).toBe('2026-10-15');
  });

  it.each([
    // Could be March 4 or April 3.
    'Me mudé el 3/4/2026.',
    'Tôi dọn đi ngày 3/4/2026.',
    // Not a year we can be sure of.
    'Me mudé el 15 de octubre del año pasado.',
    '我去年10月15日搬走了。',
    'Lumipat ako noong Oktubre 15 noong nakaraang taon.',
    'Tôi dọn đi ngày 15 tháng 10 năm ngoái.',
    '我114年10月15日搬走。',
    'I moved out 10/15/25.',
    // Not a date.
    'Me mudé el 31 de febrero.',
    '我住了10個月，搬走了。',
    // Not a day that's happened.
    'Debo salir antes del 15 de octubre.',
    '房東要我10月15日之前搬走。',
    'Dapat akong umalis bago ang Oktubre 15.',
    'Tôi phải dọn đi trước ngày 15 tháng 10.',
    // The day they moved in.
    'Me mudé aquí el 15 de octubre de 2024.',
    '我2024年10月15日搬進來。',
    'Tôi dọn vào ngày 15 tháng 10 năm 2024.',
    'Lumipat ako dito noong Oktubre 15, 2024.',
    // More than one.
    'Me mudé el 15 de octubre. Desocupé el 17 de octubre.',
  ])('is not sure of the date in %j', (text) => {
    expect(moved(text)).toBeUndefined();
  });

  it.each([
    ['Mi depósito fue de 2,400 dólares.', 2400],
    ['Mi depósito era $2.400,00.', 2400],
    ['El depósito fue de 2.400 dólares.', 2400],
    ['押金2400元', 2400],
    ['按金２４００蚊', 2400],
    ['押金是美金$2,400', 2400],
    ['Ang deposito ko ay 2,400 dolyar.', 2400],
    ['Tiền cọc là 2400 đô.', 2400],
    ['tien coc cua toi la 2400 do', 2400],
    ['Tiền cọc 2,400 đô la', 2400],
    ['My deposit was 2400 bucks.', 2400],
    // Not written out, or about something else.
    ['My deposit was $2.5k.', undefined],
    ['押金兩千四', undefined],
    ['押金2千400元', undefined],
    ['El depósito fue de 2 mil 400 dólares.', undefined],
    ['押金還沒退，每月租金$2,400。', undefined],
    ['No me devuelven el depósito. La renta era de $2,400.', undefined],
    ['Kinaltasan nila ng $800 ang deposito ko.', undefined],
    ['Họ trừ $800 tiền cọc của tôi.', undefined],
    ['They kept $800 of my deposit.', undefined],
  ])('reads the deposit in %j', (text, amount) => {
    expect(found(text).depositAmount).toBe(amount);
  });

  it.each([
    ['Solo me devolvieron $500.', 500],
    ['房東只退了$500給我。', 500],
    ['$500 lang ang ibinalik sa akin.', 500],
    ['Chủ nhà chỉ trả lại tôi $500.', 500],
    ['Nunca me devolvieron los $500.', undefined],
    ['房東沒有退還$500。', undefined],
    ['Hindi ibinalik ang $500.', undefined],
    ['Chủ nhà chưa trả lại $500.', undefined],
    ['They never returned the $500.', undefined],
  ])('reads what was returned in %j', (text, amount) => {
    expect(found(text).returnedAmount).toBe(amount);
  });

  it('keeps the deposit and what was returned apart', () => {
    for (const text of [
      'My deposit was $2,400 and they returned $500.',
      'Mi depósito era de $2,400 y solo me devolvieron $500.',
      '押金2400元，只退了500元。',
      'Ang deposito ko ay $2,400 pero $500 lang ang ibinalik.',
      'Tiền cọc $2,400 nhưng họ chỉ trả lại $500.',
    ])
      expect(found(text), text).toEqual({
        depositAmount: 2400,
        returnedAmount: 500,
      });
  });

  it("fills in nothing when the tenant and the landlord's letter disagree", () => {
    expect(
      found(
        'Me mudé el 15 de octubre.\n\nDear Alex Rivera,\nYou vacated the unit on October 17, 2026.',
      ),
    ).toEqual({ tenantName: 'Alex Rivera' });
    expect(
      moved(
        'Me mudé el 15 de octubre.\n\nYou vacated the unit on October 15, 2026.',
      ),
    ).toBe('2026-10-15');
  });

  it('quotes only the sentence, in Chinese too', () => {
    expect(
      findAnswers(
        '屋裡有發霉。我10月15日搬走。押金還沒退。',
        questions,
        TODAY,
      )[0]?.excerpt,
    ).toBe('我10月15日搬走。');
  });
});

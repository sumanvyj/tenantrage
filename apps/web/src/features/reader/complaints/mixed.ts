import type { Examples } from './score.ts';

/** More than one language at once, or an English letter after the tenant's own words. */
export const mixed: Examples = {
  'eviction-notice': [
    'Me dieron un eviction notice',
    'El landlord quiere que me salga by Friday',
    'Pinapaalis kami, 60-day notice to vacate',
    '房東給我 3-day notice',
    '我收到 court papers',
    'Chủ nhà đưa notice, bắt dọn đi',
    '房東寄了這封信，我看不懂。\n\nNOTICE TO PAY RENT OR QUIT\nWithin three (3) days',
    'No entiendo esta carta.\n\nSUMMONS\nUnlawful Detainer',
  ],
  'lockout-or-threats': [
    'cortaron el power',
    'pinutol ang power',
    '房東 changed the locks',
    'Me cambiaron los locks',
    'landlord cắt điện rồi lock me out',
    '被 landlord lock out',
  ],
  mold: ['tenemos mold en el bathroom', 'may mold sa kisame', '浴室有 mold'],
  'deposit-not-returned': [
    'no me regresan el deposit',
    'ayaw ibalik ang deposit',
  ],
  'rent-increase': [
    'subieron el rent',
    'nag-increase ng rent',
    'rent tăng quá',
  ],
};

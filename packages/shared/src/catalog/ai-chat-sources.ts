import type { LegalSource } from '../types.ts';

const PAGE = {
  title: 'Using AI? Read this first',
  citation: 'Judicial Branch of California, Using AI? Read this first (2025)',
  url: 'https://courts.ca.gov/system/files/file/using-ai-sept-2025-eng_r.pdf',
  jurisdiction: 'CA',
  checkedOn: '2026-12-10',
  verifiedBy: 'ai-only',
} satisfies Partial<LegalSource>;

/**
 * Backs the warning above the copyable AI prompts. It isn't part of any
 * guide, so the weekly source check reads it from here.
 */
export const AI_CHAT_SOURCES: LegalSource[] = [
  {
    ...PAGE,
    id: 'ca-courts-ai-wrong',
    quote: 'It may give wrong answers',
  },
  {
    ...PAGE,
    id: 'ca-courts-ai-lawyer',
    quote: 'AI is not a lawyer',
  },
  {
    ...PAGE,
    id: 'ca-courts-ai-private',
    quote: 'Don’t share personal or private information.',
  },
  {
    ...PAGE,
    id: 'ca-courts-ai-translation',
    quote:
      'AI translation between English and another language can have mistakes',
  },
];

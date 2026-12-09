import type { Category, TenantIssue } from '@tenantrage/shared';

export interface Sorted {
  category: Category;
  /** The tenant's own sentences about this. */
  said: string[];
  issues: TenantIssue[];
}

/** Most urgent first. */
const WORDS: [Category, RegExp][] = [
  [
    'harassment',
    /\b(lock(ed|ing)? (me|us) out|lock-?out|chang(ed|ing) (the|my|our) locks?|locks changed|threat|harass|evict|retaliat|shut off|(cut|shut|turned) off (my|our|the) (power|electric\w*|lights|water|gas|heat|utilit\w+)|(cut|shut|turned) (my|our|the) (power|electric\w*|lights|water|gas|heat|utilit\w+) off|cut (my|our|the) (power|electric\w*|lights|water|gas|heat|utilit\w+)|(threw|throw(s|ing)?) (out )?(my|our) (things|stuff|belongings)|yell|discriminat|racist|section 8|voucher|immigration|punish|revenge|getting back at|(after|because) i (complained|asked|reported)|notice to (quit|vacate|pay|perform)|pay (the |my |your )?(rent )?or quit|perform or quit|(3|three|30|60|90).day notice|(court|legal) papers|summons|unlawful detainer|being sued|sued me|suing me|served (me|us) (with )?papers)/i,
  ],
  [
    'repairs',
    /\b(mold|leak|broken?\b|heat(er|ing)?\b|hot water|(cock)?roach|pests?\b|rodents?\b|vermin|infest|rats?\b|mice\b|mouse\b|bed ?bugs?|bugs\b|fleas|repair|plumbing|toilet|ceiling|fix\b|fixed\b|not working|doesn'?t work)/i,
  ],
  [
    'privacy',
    /\b(without (notice|asking|knocking|permission|warning)|unannounced|(shows?|showed|showing) up (in|inside|at) (my|our)|us(ed|es|ing) (his|her|their|a) (own )?keys?|privacy|(came|comes|coming|walks?|walked|lets? (himself|herself|themsel\w+)) (in|into|inside)\b|enter(s|ed|ing)?\b)/i,
  ],
  [
    'housing-services',
    /\b(laundry|parking|garage|storage|elevator|washer|dryer|took away|amenit)/i,
  ],
  ['deposits', /\b(deposits?|money back|(move.in|pet|cleaning) fees?)\b/i],
  [
    'rent',
    /\b(more rent|rent (increase|hike|went up|is going up|goes up)|(rais|increas)(e|ed|es|ing) (my |our |the )?rent|late fee)/i,
  ],
];

/**
 * Everyday phrasings the catalog keywords don't cover yet, by issue id. They
 * only rank guides within a category that already matched.
 */
const MORE_KEYWORDS: Record<string, string[]> = {
  'eviction-notice': [
    'pay rent or quit',
    'notice to pay',
    'notice to vacate',
    'perform or quit',
    '3 day notice',
    'three-day',
    'legal papers',
    'sued',
    'suing',
  ],
  'lockout-or-threats': ['locked me out', 'locked us out', 'locks changed'],
  pests: ['bed bug', 'bedbug', 'bugs', 'fleas', 'insects'],
  // A fee at move-in is this guide's subject; a deposit's wording is the other's.
  'move-in-fees': ['move-in', 'move in'],
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * How many of the issue's keywords appear, each starting a word. One that's
 * also in the guide's title counts a little more, to break ties.
 */
const count = (text: string, issue: TenantIssue) => {
  const title = issue.title.toLowerCase();
  return [...issue.keywords, ...(MORE_KEYWORDS[issue.id] ?? [])]
    .map((k) => k.toLowerCase())
    .filter((k) => new RegExp(`(?<![a-z0-9])${escape(k)}`).test(text))
    .reduce((n, k) => n + (title.includes(k) ? 1.1 : 1), 0);
};

/**
 * Issues that share the most keywords with the complaint, urgent guides first
 * among those. If nothing matches, the category's first guides.
 */
function rank(text: string, issues: TenantIssue[]): TenantIssue[] {
  const scored = issues.map((issue, order) => ({
    issue,
    order,
    hits: count(text, issue),
  }));
  const hit = scored.filter((s) => s.hits > 0);
  if (hit.length === 0) return issues.slice(0, 3);
  const urgent = (s: (typeof hit)[number]) =>
    s.issue.workflow === 'urgent' ? 1 : 0;
  return hit
    .sort(
      (a, b) => urgent(b) - urgent(a) || b.hits - a.hits || a.order - b.order,
    )
    .slice(0, 3)
    .map((s) => s.issue);
}

/** Sorts a complaint, in any order and any words, into the app's categories. */
export function sortComplaint(text: string, issues: TenantIssue[]): Sorted[] {
  const sentences = text
    .replaceAll('’', "'")
    .split(/(?<=[.!?])\s+|\n{2,}/)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  const lower = text.replaceAll('’', "'").toLowerCase();
  return WORDS.flatMap(([category, words]) => {
    const said = sentences.filter((s) => words.test(s));
    if (said.length === 0) return [];
    const matches = rank(
      lower,
      issues.filter((i) => i.category === category),
    );
    return [{ category, said, issues: matches }];
  });
}

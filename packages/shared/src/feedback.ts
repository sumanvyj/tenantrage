// How a feedback report becomes a GitHub issue. The site uses this for its
// preview and the GitHub link; the site's Worker (apps/worker)
// uses it to write the issue it files, so both read the same.

/** Longest message the worker accepts. */
export const MAX_MESSAGE_LENGTH = 5000;

/**
 * What the page info says. Never the part of the address after `#`, the
 * reader's answers, their complaint text or anything else saved on their
 * device: only enough to find and reproduce a bug.
 */
export interface DebugInfo {
  page: string;
  view: string;
  guide?: string;
  language: string;
  version: string;
  browser: string;
  screen: string;
  time: string;
  error?: string;
}

/** Longest each page info field may be, in characters. */
export const DEBUG_LIMITS: Record<keyof DebugInfo, number> = {
  page: 300,
  view: 40,
  guide: 100,
  language: 20,
  version: 40,
  browser: 400,
  screen: 40,
  time: 40,
  error: 2000,
};

const LABELS: [keyof DebugInfo, string][] = [
  ['page', 'Page'],
  ['view', 'View'],
  ['guide', 'Guide'],
  ['language', 'Language'],
  ['version', 'Version'],
  ['browser', 'Browser'],
  ['screen', 'Screen'],
  ['time', 'Time'],
];

/** The page info as plain text, as the reader sees it before sending. */
export function formatDebugInfo(info: DebugInfo): string {
  const lines = LABELS.flatMap(([key, label]) =>
    info[key] ? [`${label}: ${info[key]}`] : [],
  );
  if (info.error) lines.push('', 'Last error:', info.error);
  return lines.join('\n');
}

/**
 * Stops a message from pinging people or teams (`@name`) or linking itself
 * into other issues (`#12`, `owner/repo#12`) when it is posted.
 */
export function defuse(text: string): string {
  return text.replace(/([@#])(?=[\w-])/g, '$1​');
}

export function issueTitle(message: string, debug?: DebugInfo): string {
  const first = message.trim().split('\n')[0]!.trim();
  if (first)
    return `Feedback: ${first.length > 70 ? `${first.slice(0, 69)}…` : first}`;
  return debug?.guide
    ? `Feedback on ${debug.guide}`
    : `Feedback on the ${debug?.view ?? 'site'}`;
}

export function issueBody(
  message: string,
  debug: DebugInfo | undefined,
  via: 'form' | 'github',
): string {
  const parts = [defuse(message.trim()) || '_(No description given.)_'];
  if (debug) {
    parts.push(
      [
        '<details><summary>Page info</summary>',
        '',
        // A fence can't be closed early by anything inside it.
        '````',
        formatDebugInfo(debug).replaceAll('`', "'"),
        '````',
        '',
        '</details>',
      ].join('\n'),
    );
  }
  parts.push(
    via === 'form'
      ? '_Sent anonymously with the feedback form on the site._'
      : '_Sent with the feedback button on the site._',
  );
  return parts.join('\n\n');
}

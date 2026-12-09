// Feedback becomes a GitHub issue. With the feedback service on (a Turnstile
// site key at build time), the form sends it to /api/feedback, which the
// site's Worker (apps/worker) files, so no GitHub account is needed. Without
// it, the form links to a prefilled GitHub issue instead.
import {
  DEBUG_LIMITS,
  formatDebugInfo,
  issueBody,
  issueTitle,
  type DebugInfo,
} from '@tenantrage/shared/feedback';
import { issueIdOf } from '../saved/useSaved.ts';
import { parseLocation } from '../../lib/routing.ts';

export { formatDebugInfo, type DebugInfo };

export const REPO_URL = 'https://github.com/sumanvyj/tenantrage';

export interface FeedbackService {
  /** Where reports go. */
  url: string;
  /** The public key for its Turnstile check. */
  siteKey: string;
}

/** Where the form sends reports, if it is set up for this build. */
export const FEEDBACK_SERVICE: FeedbackService | undefined = import.meta.env
  .VITE_TURNSTILE_SITE_KEY
  ? { url: '/api/feedback', siteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY }
  : undefined;

/** GitHub rejects very long URLs, so the reader's text is cut to fit. */
export const MAX_URL_LENGTH = 7500;

/** The build's commit, set in vite.config.ts. */
const VERSION: string = import.meta.env.VITE_COMMIT || 'dev';

interface CaughtError {
  message: string;
  stack?: string;
}

let lastError: CaughtError | undefined;

/** Remembers the latest crash so a report sent after it can include it. */
export function recordError(error: unknown) {
  if (error instanceof Error) {
    lastError = { message: error.message, stack: error.stack };
  } else {
    lastError = { message: String(error) };
  }
}

export function clearRecordedError() {
  lastError = undefined;
}

function describeError(error: CaughtError): string {
  const message = error.message.slice(0, 300);
  // A few frames are enough to find the code; the rest is framework noise.
  const frames = (error.stack ?? '')
    .split('\n')
    .filter((line) => line.trim() && !line.includes(error.message))
    .slice(0, 6)
    .map((line) => line.trim());
  return [message, ...frames].join('\n');
}

export function collectDebugInfo(locale: string, now = new Date()): DebugInfo {
  const { origin, pathname, hash } = window.location;
  const route = parseLocation(pathname, hash);
  const info: DebugInfo = {
    page: origin + pathname,
    view: route.name,
    // The guide's catalog id only, not the case id that follows it.
    guide: 'id' in route ? issueIdOf(route.id) : undefined,
    language: locale,
    version: VERSION,
    browser: navigator.userAgent,
    screen: `${window.innerWidth}×${window.innerHeight} @${window.devicePixelRatio}x`,
    time: now.toISOString(),
    error: lastError && describeError(lastError),
  };
  // Within the service's limits, so a long browser name can't get a report
  // refused.
  for (const [key, max] of Object.entries(DEBUG_LIMITS)) {
    const k = key as keyof DebugInfo;
    if (info[k] && info[k].length > max) info[k] = info[k].slice(0, max);
  }
  return info;
}

function buildUrl(message: string, debug?: DebugInfo): string {
  const params = new URLSearchParams({
    title: issueTitle(message, debug),
    body: issueBody(message, debug, 'github'),
    labels: 'feedback',
  });
  return `${REPO_URL}/issues/new?${params}`;
}

/** A link to GitHub's new issue page, filled in with the reader's feedback. */
export function feedbackIssueUrl(message: string, debug?: DebugInfo): string {
  let url = buildUrl(message, debug);
  let text = message;
  // Encoded length grows unevenly (CJK is ~9 bytes a character), so trim and
  // re-measure until it fits.
  while (url.length > MAX_URL_LENGTH && text.length > 0) {
    const over = url.length - MAX_URL_LENGTH;
    text = text.slice(0, Math.max(0, text.length - Math.max(20, over / 3)));
    url = buildUrl(`${text}…\n\n_(Cut to fit. Please paste the rest.)_`, debug);
  }
  return url;
}

export class FeedbackError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(`Feedback not sent: ${code}`);
    this.code = code;
  }
}

/** Sends a report to the feedback service; resolves to the new issue's URL. */
export async function sendFeedback(
  serviceUrl: string,
  message: string,
  debug: DebugInfo | undefined,
  token: string,
): Promise<string> {
  let response: Response;
  try {
    response = await fetch(serviceUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ message, debug, token }),
    });
  } catch {
    throw new FeedbackError('offline');
  }
  const result = (await response.json().catch(() => ({}))) as {
    url?: string;
    error?: string;
  };
  if (!response.ok || !result.url)
    throw new FeedbackError(result.error ?? 'unavailable');
  return result.url;
}

// Cloudflare Turnstile, the spam check in front of the feedback service. Its
// script loads only when someone opens the feedback form.

const SCRIPT =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface Turnstile {
  render(
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
      appearance?: 'always' | 'execute' | 'interaction-only';
      size?: 'normal' | 'flexible' | 'compact';
      language?: string;
      'refresh-expired'?: 'auto' | 'manual' | 'never';
    },
  ): string;
  reset(widget: string): void;
  remove(widget: string): void;
}

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let loading: Promise<Turnstile> | undefined;

export function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT;
    script.async = true;
    script.onload = () =>
      window.turnstile
        ? resolve(window.turnstile)
        : reject(new Error('Turnstile did not start'));
    script.onerror = () => {
      loading = undefined; // Let a later attempt try again.
      script.remove();
      reject(new Error('Turnstile did not load'));
    };
    document.head.append(script);
  });
  return loading;
}

/** Turnstile's names for our languages. */
export const TURNSTILE_LANGUAGE: Record<string, string> = {
  en: 'en',
  es: 'es',
  'zh-Hant': 'zh-tw',
  fil: 'tl',
  vi: 'vi',
};

/// <reference types="vitest/config" />
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';

// The commit this build is from, for feedback reports.
function commit(): string {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA.slice(0, 7);
  try {
    return execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
  } catch {
    return 'dev';
  }
}

const TURNSTILE = 'https://challenges.cloudflare.com';

/**
 * The page's Content Security Policy allows only this site. With the feedback
 * form on, it also allows Cloudflare's Turnstile spam check (a script and its
 * frame), which loads only when the form is opened. Reports go to this same
 * site (/api/feedback), which 'self' already covers.
 */
function feedbackCsp(turnstile: boolean): Plugin {
  return {
    name: 'feedback-csp',
    transformIndexHtml(html) {
      if (!turnstile) return html;
      const edits: [string, string][] = [
        [
          "script-src 'self' 'wasm-unsafe-eval'",
          `script-src 'self' 'wasm-unsafe-eval' ${TURNSTILE}`,
        ],
        ['object-src', `frame-src ${TURNSTILE}; object-src`],
      ];
      for (const [from, to] of edits) {
        if (!html.includes(from))
          throw new Error(`index.html's CSP no longer has "${from}"`);
        html = html.replace(from, to);
      }
      return html;
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    // The site lives at the root of tenantrage.org. Pages
    // are real paths (/california/mold/), so assets need absolute URLs.
    base: '/',
    plugins: [react(), feedbackCsp(Boolean(env.VITE_TURNSTILE_SITE_KEY))],
    // The API is the site's Worker (apps/worker: `pnpm start` there).
    server: { proxy: { '/api': 'http://localhost:8787' } },
    define: {
      'import.meta.env.VITE_COMMIT': JSON.stringify(commit()),
    },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test-setup.ts'],
    },
  };
});

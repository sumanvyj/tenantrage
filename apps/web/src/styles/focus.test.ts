import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('focus ring', () => {
  const css = (path: string) =>
    readFileSync(new URL(path, import.meta.url), 'utf8');
  const tokens = css('./tokens.css');
  const global = css('./global.css');
  const token = (name: string) =>
    new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i').exec(tokens)![1]!;
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
  };
  const contrast = (a: string, b: string) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi! + 0.05) / (lo! + 0.05);
  };

  it('stands out on the red urgent callout and timeline', () => {
    const accent = token('color-accent');
    for (const selector of ['.callout-urgent', '.status-urgent', '.timeline']) {
      const rule = new RegExp(
        `${selector.replace('.', '\\.')} :focus-visible[^{]*\\{[^}]*outline-color:\\s*var\\(--([\\w-]+)\\)`,
      ).exec(global);
      expect(rule, selector).not.toBeNull();
      expect(contrast(token(rule![1]!), accent)).toBeGreaterThanOrEqual(3);
    }
  });
});

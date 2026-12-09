import type { LegalSource } from '@tenantrage/shared';

/** One official page, with every quote a guide takes from it. */
export interface SourcePage {
  url: string;
  citation: string;
  title: string;
  /** The oldest check of any quote on the page. */
  checkedOn: string;
  quotes: string[];
}

/**
 * The catalog stores one source per quote, so a guide citing a page nine
 * times has nine sources. Lists show each page once, in first-cited order.
 */
export function groupSources(sources: LegalSource[]): SourcePage[] {
  const pages = new Map<string, SourcePage>();
  for (const s of sources) {
    const key = `${s.url}\n${s.citation}`;
    const page = pages.get(key);
    if (!page) {
      pages.set(key, {
        url: s.url,
        citation: s.citation,
        title: s.title,
        checkedOn: s.checkedOn,
        quotes: [s.quote],
      });
      continue;
    }
    if (!page.quotes.includes(s.quote)) page.quotes.push(s.quote);
    if (s.checkedOn < page.checkedOn) page.checkedOn = s.checkedOn;
  }
  return [...pages.values()];
}

import { describe, expect, it } from 'vitest';
import type { TenantIssue } from './types.ts';
import { validateIssues } from './validate.ts';
import { tenantIssues } from './catalog/index.ts';
import {
  inPlace,
  isIn,
  placeFor,
  placeOf,
  PLACES,
  slugErrors,
  slugOf,
} from './places.ts';

const find = (id: string) => tenantIssues.find((i) => i.id === id)!;
const statewide = tenantIssues.filter((i) => i.jurisdiction === 'CA');

// What a reader sees. Search keywords may name a city.
const visible = (issue: TenantIssue) => {
  const { cities: _, keywords: _k, translations, ...english } = issue;
  return JSON.stringify([
    english,
    ...Object.values(translations ?? {}).map(({ keywords: _t, ...tr }) => tr),
  ]);
};

describe('statewide guides', () => {
  it.each(statewide.map((i) => [i.id]))('%s names no city', (id) => {
    // Ids and links to other guides aren't shown.
    const { relatedIssueIds: _, ...issue } = find(id);
    const text = visible(issue).replace(
      /"(id|sourceIds)":("sf-[\w-]+"|\[[^\]]*\])/g,
      '',
    );
    expect(text).not.toMatch(
      /San Francisco|三藩市|\bS\.?F\.?\b|Rent Board|Rent Ordinance|租務委員會|Junta de Rentas|Ủy ban Thuê nhà|\bDBI\b|\b311\b|sf\.gov|evictiondefense|\(?415\)?-/,
    );
  });

  it('sends an eviction or lockout to statewide legal help', () => {
    for (const id of ['eviction-notice', 'lockout-or-threats']) {
      const issue = find(id);
      expect(issue).toMatchObject({ jurisdiction: 'CA', urgent: true });
      expect(issue.actionSteps[0]!.description).toContain('www.LawHelpCA.org');
      expect(issue.escalationResources[0]!.url).toContain('lawhelpca.org');
      for (const tr of Object.values(issue.translations!))
        expect(tr.actionSteps![0]!.description).toContain('www.LawHelpCA.org');
    }
  });
});

describe('inPlace', () => {
  it('puts San Francisco’s help first on an eviction or lockout', () => {
    for (const id of ['eviction-notice', 'lockout-or-threats']) {
      const sf = inPlace(find(id), 'SF');
      expect(sf.actionSteps[0]!.description).toContain('415-659-9184');
      expect(sf.escalationResources[0]!.url).toMatch(/evictiondefense|sf\.gov/);
      expect(sf.actionSteps).toHaveLength(find(id).actionSteps.length);
      for (const tr of Object.values(find(id).cities!.SF!.translations!))
        expect(tr.firstStep!.description).toContain('415-659-9184');
    }
  });

  it('keeps everything the state guide has', () => {
    for (const issue of statewide) {
      const sf = inPlace(issue, 'SF');
      expect(sf.sources).toEqual(expect.arrayContaining(issue.sources));
      for (const { url } of issue.escalationResources)
        expect(sf.escalationResources.map((r) => r.url)).toContain(url);
      expect(sf.eligibilityRules).toBe(issue.eligibilityRules);
      expect(sf.questions).toBe(issue.questions);
      expect(sf.letterTemplate).toBe(issue.letterTemplate);
      expect(sf.id).toBe(issue.id);
    }
  });

  it('leaves a guide alone when the city adds nothing', () => {
    const issue = find('deposit-not-returned');
    expect(inPlace(issue, 'SF')).toBe(issue);
  });

  it('knows which place a guide is for', () => {
    expect(placeOf(find('mold'))).toBe('CA');
    expect(placeOf(inPlace(find('mold'), 'SF'))).toBe('SF');
    expect(placeOf(find('sf-buyout-offer'))).toBe('SF');
  });
});

describe('validateIssues on city sections', () => {
  const mold = find('mold');
  const SF = mold.cities!.SF!;
  const errors = (section: typeof SF) =>
    validateIssues([
      { ...mold, relatedIssueIds: [], cities: { SF: section } },
    ]).join();

  it('catches a section that does not fit its guide', () => {
    expect(errors(SF)).toBe('');
    expect(errors({ ...SF, sources: [] })).toMatch(/unknown source/);
    expect(errors({ ...SF, sources: mold.sources })).toMatch(/duplicate/);
    expect(errors({ ...SF, notes: ['New'] })).toMatch(/not the same parts/);
    expect(
      errors({
        ...SF,
        steps: [{ title: 'a', description: 'b', sourceIds: [], when: [] }],
      }),
    ).toMatch(/conditions/);
  });

  it('keeps local law off statewide guides', () => {
    expect(
      validateIssues([
        {
          ...mold,
          relatedIssueIds: [],
          sources: [...mold.sources, ...SF.sources],
        },
      ]).join(),
    ).toMatch(/statewide, but source/);
    expect(
      validateIssues([
        { ...mold, relatedIssueIds: [], jurisdiction: 'SF' },
      ]).join(),
    ).toMatch(/only a statewide guide/);
  });
});

describe('addresses', () => {
  it('names every guide, without clashing with places or languages', () => {
    expect(slugErrors(tenantIssues)).toEqual([]);
    for (const issue of tenantIssues)
      expect(slugOf(issue)).not.toMatch(/^(sf|ca)-/);
    const places = Object.values(PLACES).map((p) => p.slug);
    expect(new Set(places).size).toBe(places.length);
  });

  it('catches a clash', () => {
    const mold = find('mold');
    for (const slug of ['san-francisco', 'zh-hant', 'api', 'Mold', 'a/b'])
      expect(slugErrors([{ ...mold, slug }])).toHaveLength(1);
    expect(
      slugErrors([mold, { ...mold, id: 'other', slug: 'mold' }]),
    ).toHaveLength(1);
    // A city's guides share their state's names.
    expect(
      slugErrors([
        mold,
        { ...mold, id: 'other', jurisdiction: 'SF', slug: 'mold' },
      ]),
    ).toHaveLength(1);
  });

  it('lets another state use the same name', () => {
    const mold = find('mold');
    const places = { ...PLACES, NY: { slug: 'new-york' } };
    const ny = {
      ...mold,
      id: 'ny-mold',
      jurisdiction: 'NY' as 'CA',
      slug: 'mold',
    };
    expect(slugErrors([mold, ny], places)).toEqual([]);
    expect(slugErrors([mold, ny, { ...ny, id: 'ny-2' }], places)).toHaveLength(
      1,
    );
  });

  it('says which places have a page for a guide', () => {
    expect(isIn(find('mold'), 'SF')).toBe(true);
    expect(isIn(find('deposit-not-returned'), 'SF')).toBe(false);
    expect(isIn(find('sf-no-heat'), 'CA')).toBe(false);
    expect(placeFor(find('sf-no-heat'), 'CA')).toBe('SF');
    expect(placeFor(find('mold'), 'SF')).toBe('SF');
    expect(placeFor(find('deposit-not-returned'), 'SF')).toBe('CA');
  });
});

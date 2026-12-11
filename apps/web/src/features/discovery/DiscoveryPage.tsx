import { useMemo, useState, type ReactNode } from 'react';
import {
  PLACE_IDS,
  placeOf,
  type Category,
  type Jurisdiction,
  type TenantIssue,
} from '@tenantrage/shared';
import { useHref, useI18n } from '../../i18n/I18nProvider.tsx';
import { guideRoute } from '../../lib/routing.ts';
import { PlaceBadges } from './IssueDetailPage.tsx';
import { CATEGORIES, CATEGORY_ICONS, searchIssues } from './categories.ts';

export interface DiscoveryPageProps {
  issues: TenantIssue[];
  /** The place this page is for; none on the front page. */
  place?: Jurisdiction;
  /** The main way in, above the search box. */
  start?: ReactNode;
}

export function DiscoveryPage({ issues, place, start }: DiscoveryPageProps) {
  const { t } = useI18n();
  const href = useHref();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | null>(null);

  const counts = useMemo(() => {
    const map = new Map<Category, number>();
    for (const issue of issues)
      map.set(issue.category, (map.get(issue.category) ?? 0) + 1);
    return map;
  }, [issues]);

  const results = useMemo(
    () =>
      searchIssues(issues, query).filter(
        (i) => category === null || i.category === category,
      ),
    [issues, query, category],
  );

  // Lesser-known rights, hand-picked in the catalog. Kept to one line each so
  // "All issues" stays near the top.
  const featured = issues
    .filter((i) => i.featured)
    .sort((a, b) => a.featured!.rank - b.featured!.rank);
  const filtering = query.trim() !== '' || category !== null;

  const hero = (
    <>
      <h1 className="hero-title">
        {place ? (
          t.places.title[place]
        ) : (
          <>
            {t.discovery.heroLine1}
            <br />
            <span className="accent">{t.discovery.heroLine2}</span>
          </>
        )}
      </h1>
      <p className="hero-tagline">{t.discovery.tagline}</p>
    </>
  );

  if (issues.length === 0) {
    return (
      <div className="discovery">
        <section className="hero">{hero}</section>
        <section className="callout">
          <h2>{t.discovery.comingSoonTitle}</h2>
          <p>{t.discovery.comingSoon}</p>
        </section>
      </div>
    );
  }

  return (
    <div className="discovery">
      <section className="hero">
        {hero}
        {start}
        <label className="search">
          <span className={start ? 'help' : 'search-label'}>
            {start ? t.reader.orSearch : t.discovery.searchLabel}
          </span>
          <input
            type="search"
            value={query}
            placeholder={t.discovery.searchPlaceholder}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </section>

      <section aria-label={t.discovery.categoriesLabel} className="categories">
        {CATEGORIES.filter((c) => counts.has(c)).map((c) => (
          <button
            key={c}
            type="button"
            className="category-card"
            aria-pressed={category === c}
            onClick={() => setCategory(category === c ? null : c)}
          >
            <span className="category-icon" aria-hidden="true">
              {CATEGORY_ICONS[c]}
            </span>
            <span className="category-label">{t.categories[c]}</span>
            <span className="category-count">
              {t.discovery.issueCount(counts.get(c) ?? 0)}
            </span>
          </button>
        ))}
      </section>

      {!filtering && featured.length > 0 && (
        <section className="featured">
          <h2 className="section-title">{t.discovery.featuredTitle}</h2>
          <ul className="featured-list">
            {featured.map((issue) => (
              <li key={issue.id}>
                <a href={href(guideRoute(issue))}>
                  {issue.featured!.hook}
                  {placeOf(issue) !== 'CA' && place !== placeOf(issue) && (
                    <> ({t.places.name[placeOf(issue)]})</>
                  )}
                  <span aria-hidden="true"> →</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="results">
        <h2 className="section-title">
          {filtering
            ? t.discovery.matchingTitle(results.length)
            : t.discovery.allTitle}
        </h2>
        {results.length === 0 ? (
          <div className="empty">
            <p>{t.discovery.empty}</p>
            <button
              type="button"
              className="button"
              onClick={() => {
                setQuery('');
                setCategory(null);
              }}
            >
              {t.discovery.clearSearch}
            </button>
          </div>
        ) : (
          <IssueList issues={results} />
        )}
      </section>

      <nav className="places" aria-labelledby="places-title">
        <h2 className="section-title" id="places-title">
          {t.places.listTitle}
        </h2>
        <ul className="bullets">
          {PLACE_IDS.map((id) => (
            <li key={id}>
              <a
                href={href({ name: 'place', place: id })}
                aria-current={id === place ? 'page' : undefined}
              >
                {t.places.title[id]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function IssueList({ issues }: { issues: TenantIssue[] }) {
  const { t } = useI18n();
  const href = useHref();
  return (
    <ul className="issue-list">
      {issues.map((issue) => (
        <li key={issue.id}>
          <a className="issue-card" href={href(guideRoute(issue))}>
            <span className="issue-meta">
              <PlaceBadges issue={issue} />
              {issue.urgent && (
                <span className="badge badge-urgent">
                  {t.discovery.urgentBadge}
                </span>
              )}
            </span>
            <span className="issue-title">{issue.title}</span>
            <span className="issue-desc">{issue.shortDescription}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

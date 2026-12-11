import type { TenantIssue } from '../../types.ts';

/**
 * The English text that translations were made from, per issue.
 * `IssueTranslation` arrays (ruleExplanations, actionSteps, eligibility, ...)
 * are matched to the English arrays by index, so reordering, inserting or
 * rewording an English entry silently shows translations of the wrong text.
 * A reworded question, step or letter would leave an old translation in place.
 * A committed snapshot of this (english-snapshot.json) makes that a test
 * failure instead.
 */
export interface EnglishSnapshotEntry {
  ruleExplanations: string[];
  actionSteps: string[];
  stepDescriptions: string[];
  /** Each label, help text and option. */
  questions: string[];
  /** The letter's lines. */
  letter: string[];
  eligibility: string[];
  exceptions: string[];
  evidenceChecklist: string[];
  /** Each city section's notes and steps. */
  cities?: string[];
}
export type EnglishSnapshot = Record<string, EnglishSnapshotEntry>;

const FIELDS: (keyof EnglishSnapshotEntry)[] = [
  'ruleExplanations',
  'actionSteps',
  'stepDescriptions',
  'questions',
  'letter',
  'eligibility',
  'exceptions',
  'evidenceChecklist',
  'cities',
];

/** Snapshot of every issue that has at least one translation. */
export function englishSnapshot(issues: TenantIssue[]): EnglishSnapshot {
  const snapshot: EnglishSnapshot = {};
  for (const issue of [...issues].sort((a, b) => a.id.localeCompare(b.id))) {
    if (Object.keys(issue.translations ?? {}).length === 0) continue;
    snapshot[issue.id] = {
      ruleExplanations: issue.eligibilityRules.map((r) => r.explanation),
      actionSteps: issue.actionSteps.map((s) => s.title),
      stepDescriptions: issue.actionSteps.map((s) => s.description),
      questions: issue.questions.flatMap((q) => [
        `${q.id}: ${q.label}`,
        ...(q.helpText ? [`${q.id} help: ${q.helpText}`] : []),
        ...(q.options ?? []).map((o) => `${q.id}=${o.value}: ${o.label}`),
      ]),
      letter: issue.letterTemplate?.split('\n').filter(Boolean) ?? [],
      eligibility: issue.eligibility,
      exceptions: issue.exceptions,
      evidenceChecklist: issue.evidenceChecklist,
    };
    const cities = Object.entries(issue.cities ?? {}).flatMap(
      ([city, section]) =>
        [
          section.firstStep?.title,
          section.firstStep?.description,
          ...section.notes,
          ...section.steps.flatMap((s) => [s.title, s.description]),
        ]
          .filter((text) => text !== undefined)
          .map((text) => `${city}: ${text}`),
    );
    if (cities.length > 0) snapshot[issue.id]!.cities = cities;
  }
  return snapshot;
}

/** Human-readable differences between a recorded snapshot and the current one. */
export function snapshotDrift(
  recorded: EnglishSnapshot,
  current: EnglishSnapshot,
): string[] {
  const drift: string[] = [];
  const ids = [...new Set([...Object.keys(recorded), ...Object.keys(current)])];
  for (const id of ids.sort()) {
    const was = recorded[id];
    const now = current[id];
    if (!was) {
      drift.push(`${id}: newly translated, not in the snapshot`);
      continue;
    }
    if (!now) {
      drift.push(`${id}: in the snapshot but no longer translated`);
      continue;
    }
    for (const field of FIELDS) {
      const a = was[field] ?? [];
      const b = now[field] ?? [];
      for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if (a[i] === b[i]) continue;
        if (a[i] === undefined)
          drift.push(`${id} ${field}[${i}]: added "${b[i]}"`);
        else if (b[i] === undefined)
          drift.push(`${id} ${field}[${i}]: removed "${a[i]}"`);
        else drift.push(`${id} ${field}[${i}]: was "${a[i]}", now "${b[i]}"`);
      }
    }
  }
  return drift;
}

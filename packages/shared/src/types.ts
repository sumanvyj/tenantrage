// Shared contract between the legal catalog (data) and the app (UI + engine).
// Changing it affects the catalog, validator, engine and UI together.

export type Category =
  | 'deposits'
  | 'rent'
  | 'repairs'
  | 'housing-services'
  | 'privacy'
  | 'harassment';

export type Jurisdiction = 'SF' | 'CA';

/** A place inside the state with its own sections on statewide guides. */
export type City = Exclude<Jurisdiction, 'CA'>;

/**
 * Languages the app supports: English plus San Francisco's required
 * languages under its Language Access Ordinance.
 */
export const LOCALES = ['en', 'zh-Hant', 'es', 'fil', 'vi'] as const;
export type Locale = (typeof LOCALES)[number];
export type TranslatedLocale = Exclude<Locale, 'en'>;

/** Date answers are ISO 'YYYY-MM-DD' strings. 'unsure' means unanswered. */
export type Answer = string | number | boolean;
export type Answers = Record<string, Answer>;

export const UNSURE = 'unsure';

export interface LegalSource {
  id: string;
  title: string;
  citation: string;
  url: string;
  jurisdiction: Jurisdiction;
  /** 'YYYY-MM-DD' */
  checkedOn: string;
  /**
   * Who last matched the quote against the page. AI checks are enough to
   * publish (see docs/methodology.md); 'human' just records an extra check.
   */
  verifiedBy: 'human' | 'ai-only';
  /** Short verbatim excerpt from the source supporting the claim. */
  quote: string;
}

export interface QuestionOption {
  label: string;
  value: string;
}

export interface Question {
  id: string;
  label: string;
  helpText?: string;
  type: 'text' | 'number' | 'date' | 'boolean' | 'select';
  options?: QuestionOption[];
  required?: boolean;
  allowUnsure?: boolean;
  affectsEligibility?: boolean;
}

export type ConditionOperator =
  | 'eq'
  | 'neq'
  | 'gt'
  | 'gte'
  | 'lt'
  | 'lte'
  | 'answered'
  | 'unanswered'
  | 'daysSinceGt'
  | 'daysSinceLte';

export interface Condition {
  questionId: string;
  operator: ConditionOperator;
  /** For daysSince*: a number of days. Unused for answered/unanswered. */
  value?: Answer;
}

export interface EligibilityRule {
  /** All must hold. */
  conditions: Condition[];
  outcome: 'possible' | 'exception' | 'uncertain';
  explanation: string;
  /**
   * Optional. What the landlord must do within this rule's daysSince* number
   * of days, e.g. "Deadline to return your deposit". Shows a dated timeline.
   */
  landlordDeadline?: string;
}

export interface ActionStep {
  title: string;
  description: string;
  sourceIds: string[];
  /** All must hold for the step to be included. */
  when?: Condition[];
}

export interface Resource {
  title: string;
  description: string;
  url: string;
}

/**
 * What one city adds to a statewide guide. `inPlace` (places.ts) puts
 * the two together, so the state's text is never copied.
 */
export interface CitySection {
  /** Listed before the statewide help. */
  resources: Resource[];
  /** Replaces the state guide's first step, which is to find help. */
  firstStep?: ActionStep;
  /** What the city's law adds, or an exception to it. */
  notes: string[];
  /** Shown to everyone in the city: `when` isn't read. */
  steps: ActionStep[];
  /** Steps here may cite these or the state guide's sources. */
  sources: LegalSource[];
  translations?: Partial<Record<TranslatedLocale, CitySectionTranslation>>;
}

/** `notes` and `steps` line up with the section's English by index. */
export interface CitySectionTranslation {
  firstStep?: { title: string; description: string };
  notes: string[];
  steps: { title: string; description: string }[];
}

export type Workflow = 'guided' | 'information';

export interface TenantIssue {
  /** Never shown, and never changed: saved answers are kept under it. */
  id: string;
  /** The guide's name in its address, if not its id. See `slugOf`. */
  slug?: string;
  category: Category;
  jurisdiction: Jurisdiction;
  title: string;
  shortDescription: string;
  summary: string;
  keywords: string[];

  workflow: Workflow;
  /**
   * Free help comes first on the guide, its questions and its plan, which is
   * always `seek-legal-help`. Independent of `workflow`.
   */
  urgent?: boolean;

  eligibility: string[];
  exceptions: string[];
  sources: LegalSource[];

  questions: Question[];
  eligibilityRules: EligibilityRule[];
  actionSteps: ActionStep[];
  evidenceChecklist: string[];

  /**
   * Uses {{questionId}} placeholders; {{today}} is reserved. Optional: a plan
   * without one still fits the steps to the tenant's answers.
   */
  letterTemplate?: string;
  escalationResources: Resource[];

  /** On statewide guides only: what each city adds. */
  cities?: Partial<Record<City, CitySection>>;

  /** Something to use on the guide's page, above what it says. */
  tool?: 'rent-check';

  /** Set by `inPlace`, never in the catalog: the city's own notes and steps. */
  local?: { city: City; notes: string[]; steps: ActionStep[] };

  /** Ids of other catalog issues worth reading alongside this one. */
  relatedIssueIds?: string[];

  /**
   * Shown on the home page under "Rights you might not know you have", in
   * `rank` order. `hook` is one plain sentence naming the right; it must not
   * say more than the guide's sources support.
   */
  featured?: { rank: number; hook: string };

  /**
   * Optional translations layered over the English fields above. English is
   * always the source of truth; rules and answers never change per language.
   */
  translations?: Partial<Record<TranslatedLocale, IssueTranslation>>;
}

/**
 * A translation of one issue's tenant-facing text. Every field is optional:
 * anything missing falls back to English. Arrays line up by index with the
 * issue's English arrays (`undefined` entries fall back to English).
 */
export interface IssueTranslation {
  /** Who reviewed the translation. Unreviewed ones are shown with a notice. */
  reviewedBy: 'human' | 'ai-only';
  title?: string;
  shortDescription?: string;
  summary?: string;
  /** Translated `featured.hook`, for featured issues. */
  featuredHook?: string;
  /** Extra search terms in this language (English keywords still match). */
  keywords?: string[];
  eligibility?: (string | undefined)[];
  exceptions?: (string | undefined)[];
  evidenceChecklist?: (string | undefined)[];
  /** By question id. Option labels are keyed by option value. */
  questions?: Record<
    string,
    { label?: string; helpText?: string; options?: Record<string, string> }
  >;
  /** Lines up with `eligibilityRules`: translated `explanation`s. */
  ruleExplanations?: (string | undefined)[];
  /** Lines up with `eligibilityRules`: translated `landlordDeadline`s. */
  ruleDeadlines?: (string | undefined)[];
  actionSteps?: ({ title?: string; description?: string } | undefined)[];
  /**
   * The letter template translated, using the same {{placeholders}}. Shown to
   * the tenant as a read-only copy; the letter they send stays in English.
   */
  letterTemplate?: string;
}

/**
 * - `needs-more-information`: eligibility questions are still unanswered.
 * - `not-confirmed`: everything is answered, but no rule says the protection
 *   may apply (for example the deadline hasn't passed yet, or the landlord
 *   already sent what the law requires).
 */
export type Applicability =
  | 'potentially-applicable'
  | 'exception-identified'
  | 'needs-more-information'
  | 'not-confirmed'
  | 'seek-legal-help';

export interface ActionPlan {
  applicability: Applicability;

  explanation: string[];
  steps: ActionStep[];
  evidenceChecklist: string[];
  letter?: string;
  escalationResources: Resource[];
  sources: LegalSource[];
}

export type GenerateActionPlan = (
  issue: TenantIssue,
  answers: Answers,
  /** 'YYYY-MM-DD', local calendar date */
  today: string,
) => ActionPlan;

export type RenderTemplate = (
  template: string,
  answers: Answers,
  questions: Question[],
  today: string,
) => string;

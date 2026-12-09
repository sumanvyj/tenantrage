import { describe, expect, it } from 'vitest';
import { generateActionPlan } from '../engine/generateActionPlan.ts';
import type { Answers, TenantIssue } from '../types.ts';
import { tenantIssues } from './index.ts';

const TODAY = '2026-12-08';
const services = tenantIssues.find(
  (i) => i.id === 'decreased-housing-services',
) as TenantIssue;
const PETITION = 'File a free decrease-in-services petition';
const SEISMIC = 'Check special rules with a counselor';

const eligible: Answers = {
  tenantName: 'Ana',
  unitAddress: '1 Main St',
  serviceType: 'parking',
  rentControlled: 'yes',
  includedAtStart: 'in-lease',
  substantialLoss: true,
  rentReduced: false,
  seismicWork: false,
};

describe('decreased-housing-services', () => {
  it('may apply when the loss is not from mandatory seismic work', () => {
    const plan = generateActionPlan(services, eligible, TODAY);
    expect(plan.applicability).toBe('potentially-applicable');
    expect(plan.steps.map((s) => s.title)).toContain(PETITION);
    expect(plan.letter).toBeDefined();
  });

  it('gives no petition advice or letter for a temporary seismic loss', () => {
    const plan = generateActionPlan(
      services,
      { ...eligible, seismicWork: true },
      TODAY,
    );
    expect(plan.applicability).toBe('exception-identified');
    expect(plan.explanation.join(' ')).toContain('Chapter 34B');
    expect(plan.letter).toBeUndefined();
    const titles = plan.steps.map((s) => s.title);
    expect(titles).not.toContain(PETITION);
    expect(titles).not.toContain('Tell your landlord in writing');
    expect(titles).toContain(SEISMIC);
    const seismic = plan.steps.find((s) => s.title === SEISMIC);
    expect(seismic?.sourceIds).toContain('sf-admin-37.2r-seismic');
  });

  it('needs an answer about seismic work before saying it may apply', () => {
    const plan = generateActionPlan(
      services,
      { ...eligible, seismicWork: 'unsure' },
      TODAY,
    );
    expect(plan.applicability).toBe('needs-more-information');
    expect(plan.steps.map((s) => s.title)).not.toContain(PETITION);
  });

  it('never points to a letter "below" that may not be drafted', () => {
    const noLetter = generateActionPlan(
      services,
      { ...eligible, substantialLoss: false },
      TODAY,
    );
    expect(noLetter.letter).toBeUndefined();
    for (const step of services.actionSteps)
      expect(step.description).not.toMatch(/letter below/i);
  });

  it('names the chosen service in the letter', () => {
    const plan = generateActionPlan(
      services,
      { ...eligible, serviceType: 'shared space' },
      TODAY,
    );
    expect(plan.letter).toContain('Service: shared space');
    expect(plan.letter).toContain(
      'What changed: [Describe the service and what changed]',
    );
  });
});

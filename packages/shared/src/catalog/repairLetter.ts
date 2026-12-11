// The questions and letter shared by the repair guides. The letter only asks:
// it states what the tenant typed and cites no law, deadline or city, so it
// fits any home in California. The guides' own steps carry the law.

import type { TenantIssue } from '../types.ts';

const letterTemplate = [
  '{{today}}',
  '',
  'To: {{landlordName}}',
  'Re: Request for repairs at {{unitAddress}}',
  '',
  'Dear {{landlordName}},',
  '',
  'I am your tenant at {{unitAddress}}. I am writing to ask you to fix the following:',
  '',
  '{{problemDescription}}',
  '',
  'Please let me know in writing, as soon as you can, when it will be fixed.',
  '',
  'Sincerely,',
  '{{tenantName}}',
].join('\n');

/** Makes a guide guided, with free help first. `example` shows what to type. */
export const repairLetter = (example: string) =>
  ({
    workflow: 'guided',
    urgent: true,
    questions: [
      {
        id: 'tenantName',
        label: 'Your full name',
        type: 'text',
        required: true,
      },
      {
        id: 'landlordName',
        label: 'Landlord or property manager name',
        type: 'text',
      },
      {
        id: 'unitAddress',
        label: 'Address of your home',
        type: 'text',
        required: true,
      },
      {
        id: 'problemDescription',
        label:
          'What needs to be fixed? Say what you see, where it is, and about when it started.',
        helpText: example,
        type: 'text',
        required: true,
      },
    ],
    letterTemplate,
  }) satisfies Partial<TenantIssue>;

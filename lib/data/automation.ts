export const automationStack = ['n8n', 'Make', 'Zapier', 'Azure OpenAI', 'Google Sheets', 'Gmail', 'Slack', 'Webhooks'];

export interface AutomationSystem {
  slug: string;
  name: string;
  kind: string;
  businessProblem: string;
  workflow: string;
  aiProcessing: string;
  result: string;
  integrations: string[];
  repoUrl: string | null;
}

// Only systems that were really built and delivered belong here.
export const automationSystems: AutomationSystem[] = [
  {
    slug: 'meeting-optimizer',
    name: 'Meeting Summaries & Action Items',
    kind: 'Personal project',
    businessProblem: 'Decisions and tasks from long meetings get lost when nobody writes them down.',
    workflow: 'A meeting recording is sent to the workflow, including audio files larger than 25 MB.',
    aiProcessing: 'The audio is transcribed, then the model writes a summary and pulls out each task.',
    result: 'Tasks are saved in Google Sheets and sent to the team through Slack and Gmail.',
    integrations: ['n8n', 'Azure OpenAI', 'Google Sheets', 'Slack', 'Gmail'],
    repoUrl: 'https://github.com/Ahmed1Osman/ai-meeting-optimizer-',
  },
  {
    slug: 'financial-approvals',
    name: 'Financial Workflow Approvals',
    kind: 'Client project',
    businessProblem: 'Financial steps need to move faster without anyone losing control over sensitive decisions.',
    workflow: 'I mapped the client\u2019s process and agreed the requirements and acceptance criteria first.',
    aiProcessing: 'The automation prepares each step and stops for human approval before anything sensitive.',
    result: 'A working n8n automation, delivered with handover notes.',
    integrations: ['n8n', 'LLMs', 'Human approval'],
    repoUrl: null,
  },
  {
    slug: 'medical-clinics',
    name: 'Medical Clinic Workflows',
    kind: 'Freelance',
    businessProblem: 'Clinics repeat the same daily administrative work by hand, and every clinic works differently.',
    workflow: 'I start from how the clinic already works and what its staff need.',
    aiProcessing: 'Repeated steps move into n8n workflows adapted to that clinic.',
    result: 'Automation systems built and delivered to medical clinics.',
    integrations: ['n8n'],
    repoUrl: null,
  },
  {
    slug: 'crm-automation',
    name: 'CRM Automation',
    kind: 'Freelance',
    businessProblem: 'Customer details and follow-ups are hard to keep up to date by hand.',
    workflow: 'The client\u2019s requirements are turned into clear workflow steps.',
    aiProcessing: 'n8n carries out those steps and keeps the customer records moving.',
    result: 'Working CRM automations delivered to freelance clients.',
    integrations: ['n8n', 'CRM'],
    repoUrl: null,
  },
];

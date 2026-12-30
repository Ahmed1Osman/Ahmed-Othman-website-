export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  commitment: string;
  location?: string;
  current: boolean;
  bullets: string[];
  tech: string[];
}

// Source of truth: CV. Add a new role by appending one object here —
// no other file needs to change.
export const experience: ExperienceEntry[] = [
  {
    id: 'vionex',
    company: 'Vionex Digital Solutions',
    role: 'Head of AI & Automation',
    period: 'Jun 2025 — Present',
    commitment: 'Part-time',
    current: true,
    bullets: [
      'Build production AI and operational applications for healthcare, government, and education, from client requirements to deployment.',
      'Lead the technical work on a bilingual training platform: server, manager website, AI models, and AWS infrastructure.',
      'Built LLM workflows with LangGraph, tool calling, RAG, and multimodal AI.',
      'Developed a bilingual learning platform backend with 50+ REST APIs, role-based permissions, and Redis.',
      'Integrated storage, video processing, transcription, translation, and live sessions, and automated releases with Docker and GitHub Actions.',
    ],
    tech: ['Python', 'FastAPI', 'Go', 'React', 'PostgreSQL', 'AWS', 'Docker', 'LangGraph'],
  },
  {
    id: 'instant',
    company: 'Instant Software Solutions',
    role: 'AI Instructor',
    period: 'Sep 2026 — Dec 2026',
    commitment: 'Remote',
    current: false,
    bullets: [
      'Delivered and recorded structured AI training built on real examples, exercises, and applied projects.',
      'Guided learners through project requirements, implementation, and troubleshooting.',
    ],
    tech: ['Generative AI', 'AI Tools', 'Training'],
  },
  {
    id: 'elevorix',
    company: 'Elevorix Academy',
    role: 'AI & Automation Instructor',
    period: 'Dec 2025 — Dec 2026',
    commitment: 'Remote',
    current: false,
    bullets: [
      'Delivered practical AI and automation training in Arabic for technical and non-technical professionals.',
      'Covered generative AI, agents, RAG, n8n, Make, and Zapier, with working systems for finance, marketing, and operations.',
    ],
    tech: ['n8n', 'Make', 'Zapier', 'RAG', 'AI Agents'],
  },
  {
    id: 'innocode',
    company: 'Inno Code',
    role: 'Data Analysis & AI Instructor',
    period: 'Feb 2025 — Mar 2026',
    commitment: 'Part-time',
    current: false,
    bullets: [
      'Designed and delivered AI/ML training covering Python, NLP, deep learning, and LLMs.',
      'Mentored 100+ learners through hands-on, project-based curriculum.',
    ],
    tech: ['Python', 'NLP', 'Deep Learning', 'LLMs'],
  },
  {
    id: 'nti',
    company: 'National Telecommunication Institute',
    role: 'AI Engineer — Training',
    period: 'Aug 2024 — Oct 2024',
    commitment: 'Training',
    current: false,
    bullets: [
      'Built Arabic LLM applications with custom retrieval pipelines and domain-specific prompt engineering for the telecom sector.',
      'Developed automated web scraping agents that populated and maintained RAG knowledge bases with built-in data quality validation.',
      'Implemented evaluation frameworks measuring LLM accuracy across Arabic-language datasets.',
    ],
    tech: ['Arabic NLP', 'RAG', 'Prompt Engineering', 'Web Scraping'],
  },
  {
    id: 'technocolabs',
    company: 'Technocolabs Softwares',
    role: 'Data Scientist — Internship',
    period: 'Jul 2023 — Sep 2023',
    commitment: 'Internship',
    current: false,
    bullets: [
      'Led end-to-end ML projects from raw data collection through FastAPI deployment.',
      'Achieved 85%+ accuracy on business forecasting models with a full pipeline from preprocessing to production API.',
    ],
    tech: ['Python', 'FastAPI', 'Machine Learning'],
  },
];

export const education = {
  degree: 'BSc, Computer Science & Artificial Intelligence',
  school: 'Nile University',
  period: '2021 — 2025',
  grade: 'Very Good',
  gradProject: {
    name: 'MAYOM — Self-Evolving Knowledge Graph Framework for Enhanced RAG Systems',
    date: 'Jun 2025',
    description:
      'Led development of an autonomous AI agent framework enabling LLMs to independently construct and enrich knowledge graphs — multi-agent orchestration with specialized roles for extraction, validation, and graph construction, with agent-to-agent communication protocols for collaborative knowledge building.',
    tech: ['Llama 3', 'Neo4j', 'Ollama', 'GraphRAG', 'React', 'LangChain'],
  },
};

export const publications = [
  {
    title: 'Selection, Not Scale: A Pre-Registered Ladder Study of a 0.6B Arabic MCQ Generator',
    venue: 'Preprint, Zenodo · Nov 2026',
    url: 'https://doi.org/10.5281/zenodo.24357372',
    summary:
      'Shows that choosing the best answer at test time drives nearly all the quality gains of a small Arabic question generator, bringing it level with a tuned model almost three times its size.',
  },
];

export const certifications = [
  'Machine Learning Specialization',
  'Deep Learning Specialization',
  'Large Language Model Operations (LLMOps) Specialization',
  'HCIA-AI — Huawei',
  'Training Certificate — National Telecommunication Institute',
  'Technocolabs Certificate & Letter of Recommendation',
];

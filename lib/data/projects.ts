export type ProjectCategory =
  | 'AI Agents'
  | 'Full-Stack Platforms'
  | 'RAG Systems';

export interface Project {
  slug: string;
  name: string;
  org?: string;
  oneLiner: string;
  category: ProjectCategory;
  status: 'shipped' | 'production' | 'academic';
  problem: string;
  solution: string;
  contribution: string;
  architecture?: string;
  features: string[];
  results: string[];
  tech: string[];
  // Leave null when there is nothing public to link to.
  demoUrl: string | null;
  repoUrl: string | null;
  caseStudyUrl: string | null;
  screenshots: string[];

  featured: boolean;
}

// Add a new project by appending one object here. No component needs to change.
export const projects: Project[] = [
  {
    slug: 'musa-voice-agent',
    name: 'Musa',
    oneLiner: 'Arabic voice assistant that talks, remembers past chats, uses tools, and reads images.',
    category: 'AI Agents',
    status: 'shipped',
    problem:
      'Voice assistants for Arabic often lose context between sessions and depend on a single model provider.',
    solution:
      'Built an Arabic-first assistant that listens, answers in Egyptian Arabic, keeps memory across sessions, and picks between language models depending on the task.',
    contribution: 'Designed and built it independently: the agent, memory, model routing, API, and interface.',
    architecture:
      'Groq Whisper for speech recognition → LangGraph agent with tools and mem0 memory → Llama 3.3 or Gemini 2.5 Flash → edge-tts for the spoken reply, served through FastAPI.',
    features: [
      'Voice and text chat in Arabic and English',
      'Memory that carries over between sessions',
      'Image and document analysis with Gemini',
      'Tool calling and structured outputs',
      'Tracing with LangSmith',
    ],
    results: [],
    tech: ['LangGraph', 'FastAPI', 'Groq Whisper', 'Gemini', 'mem0', 'LangSmith'],
    demoUrl: null,
    repoUrl: 'https://github.com/Ahmed1Osman/musa-agent',
    caseStudyUrl: null,
    screenshots: ['/musa-voice.png'],
    featured: true,
  },
  {
    slug: 'mansoura-ophthalmic-booking',
    name: 'Mansoura Ophthalmic Hospital Booking',
    org: 'Vionex',
    oneLiner: 'Bilingual booking site for an eye hospital, with real-time scheduling.',
    category: 'Full-Stack Platforms',
    status: 'production',
    problem:
      'The hospital needed online booking in Arabic and English, correct patient details at intake, and a way to see problems after launch.',
    solution:
      'Built a bilingual booking platform with real-time scheduling and national ID parsing, with monitoring and analytics included from the start.',
    contribution: 'Developed the platform and set up its production monitoring.',
    architecture: 'Flask backend and PostgreSQL on Railway, Sentry for errors, PostHog for usage analytics.',
    features: ['Real-time appointment scheduling', 'National ID parsing', 'Arabic and English interface', 'Error monitoring and usage analytics'],
    results: [],
    tech: ['Flask', 'PostgreSQL', 'Railway', 'Sentry', 'PostHog'],
    demoUrl: 'https://www.ramadmansourabooking.com/',
    repoUrl: null,
    caseStudyUrl: null,
    screenshots: ['/mansoura-booking.png'],
    featured: true,
  },
  {
    slug: 'healthcare-management-platform',
    name: 'Healthcare Management Platform',
    org: 'Vionex',
    oneLiner: 'Offline-first system for eye clinics: patient records, examinations, and Arabic PDF reports.',
    category: 'Full-Stack Platforms',
    status: 'production',
    problem:
      'Eye clinics need patient records and examinations available even when the internet connection drops, with reports printed in Arabic.',
    solution:
      'Delivered an offline-first ophthalmology system with a React interface and a secured FastAPI backend, deployed in containers.',
    contribution: 'Designed the architecture and built the frontend, the backend, and the deployment.',
    architecture: 'React (TypeScript) frontend, FastAPI with SQLAlchemy and WebSockets, PostgreSQL, Docker on Railway.',
    features: [
      'Patient records and medical examinations',
      'Works offline first',
      'Right-to-left Arabic PDF reports',
      'JWT sign-in, role-based access, and AES-256 encryption',
    ],
    results: [],
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'WebSockets', 'Docker'],
    demoUrl: null,
    repoUrl: null,
    caseStudyUrl: null,
    screenshots: [],
    featured: true,
  },
  {
    slug: 'elixir-training-platform',
    name: 'Elixir',
    org: 'Vionex',
    oneLiner: 'Bilingual pharmacy training platform with AI voice customers and a website for managers.',
    category: 'Full-Stack Platforms',
    status: 'production',
    problem:
      'Pharmacy teams need to practise customer conversations and product knowledge, and managers need to see how each branch is doing.',
    solution:
      'A training platform in Arabic and English where trainees talk to AI customers, with a website where managers follow progress, give assignments, and edit content.',
    contribution:
      'Lead the server, the manager website, the AI models, and the AWS infrastructure. The 3D app is built with teammates.',
    architecture: 'Go API with SQLite, JavaScript manager website, AWS Bedrock and ElevenLabs for AI, running on EC2, S3, and CloudFront.',
    features: [
      'Trainee progress, assignments, and leaderboards',
      'Access by company, city, and branch',
      'AI import of product lists from Excel, PDF, and images, with manager approval',
      'Backups, monitoring alerts, and CI/CD',
    ],
    results: [],
    tech: ['Go', 'SQLite', 'JavaScript', 'AWS', 'Bedrock', 'ElevenLabs'],
    demoUrl: null,
    repoUrl: null,
    caseStudyUrl: null,
    screenshots: [],
    featured: true,
  },
  {
    slug: 'retailo-lms',
    name: 'Retailo Academy',
    org: 'Vionex',
    oneLiner: 'Backend for a bilingual learning platform, with 50+ REST APIs.',
    category: 'Full-Stack Platforms',
    status: 'production',
    problem:
      'A bilingual learning platform needed a backend for accounts, permissions, courses, video, and live sessions.',
    solution:
      'Built the FastAPI backend: authentication, role-based permissions, course management, and AWS services for media and translation.',
    contribution: 'Owned the backend: API design, database, and AWS integration.',
    architecture:
      'FastAPI, PostgreSQL, and Redis, with AWS S3 and CloudFront for media, MediaConvert for video, Translate for bilingual content, and Zoom for live sessions.',
    features: ['Role-based permissions', '50+ REST endpoints', 'Video processing and delivery', 'Transcription, translation, and live sessions'],
    results: [],
    tech: ['FastAPI', 'PostgreSQL', 'Redis', 'AWS', 'Docker'],
    demoUrl: 'https://www.retailoacademy.com/',
    repoUrl: null,
    caseStudyUrl: null,
    screenshots: ['/retailo-academy.png'],
    featured: false,
  },
  {
    slug: 'intelligent-rag-system',
    name: 'Document Q&A (RAG)',
    oneLiner: 'Ask questions about your own documents and get answers with their sources.',
    category: 'RAG Systems',
    status: 'shipped',
    problem: 'Finding one answer inside a large set of documents is slow, and an answer without its source is hard to trust.',
    solution:
      'Built a system that indexes uploaded documents, finds the relevant passages, and answers with links back to them.',
    contribution: 'Designed and built it end to end.',
    architecture: 'Next.js interface, FastAPI backend, ChromaDB for vector search, PostgreSQL and Redis, Airflow for scheduled ingestion, all in Docker Compose.',
    features: ['Document upload and indexing', 'Answers with sources', 'Scheduled ingestion with Airflow', 'Runs with Docker Compose'],
    results: [],
    tech: ['FastAPI', 'Next.js', 'ChromaDB', 'LangChain', 'Airflow', 'Docker'],
    demoUrl: null,
    repoUrl: 'https://github.com/Ahmed1Osman/RAG-System',
    caseStudyUrl: null,
    screenshots: ['/rag-chat.png'],
    featured: false,
  },
  {
    slug: 'therapeutic-chatbot',
    name: 'Therapeutic Chatbot',
    oneLiner: 'GraphRAG healthcare chatbot over a 107K-relation knowledge graph.',
    category: 'RAG Systems',
    status: 'shipped',
    problem:
      'Mental-health-oriented conversational agents need to reason over structured clinical knowledge, not just retrieve loose text chunks, and to hold context across a multi-turn conversation.',
    solution:
      'Built a GraphRAG-based chatbot over a 107,000-relation Neo4j knowledge graph, with adaptive graph retrieval and long-term conversational memory.',
    contribution: 'Designed and built the system, including the graph retrieval strategy and memory handling.',
    architecture: 'Neo4j knowledge graph (107K relations), GraphRAG retrieval, Llama 3 for generation, LangChain for orchestration.',
    features: ['Adaptive graph retrieval', 'Long-term conversational memory', 'Multi-turn dialogue management'],
    results: [],
    tech: ['Neo4j', 'LangChain', 'Llama 3', 'GraphRAG'],
    demoUrl: null,
    repoUrl: null,
    caseStudyUrl: null,
    screenshots: [],
    featured: false,
  },
  {
    slug: 'mayom',
    name: 'MAYOM',
    org: 'Graduation Project — Nile University',
    oneLiner: 'Self-evolving knowledge graph framework for enhanced RAG systems.',
    category: 'AI Agents',
    status: 'academic',
    problem:
      'Static knowledge graphs used for RAG go stale — they need continuous extraction, validation, and enrichment as new information arrives, which is a multi-step process that is hard to do manually at scale.',
    solution:
      'Led development of an autonomous agent framework where LLMs independently construct and enrich knowledge graphs, using multi-agent orchestration with specialized roles for extraction, validation, and graph construction, communicating over an agent-to-agent protocol.',
    contribution: 'Led development of the framework as the graduation project.',
    architecture: 'Multi-agent orchestration with specialized extraction/validation/construction agents, agent-to-agent communication protocol, Neo4j-backed graph store.',
    features: ['Autonomous knowledge extraction and validation', 'Multi-agent orchestration with specialized roles', 'Agent-to-agent communication protocol'],
    results: [],
    tech: ['Llama 3', 'Neo4j', 'Ollama', 'GraphRAG', 'React', 'LangChain'],
    demoUrl: null,
    repoUrl: null,
    caseStudyUrl: null,
    screenshots: [],
    featured: false,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

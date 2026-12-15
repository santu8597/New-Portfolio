export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: 'ai-ml' | 'agents-voice';
  categoryLabel: string;
  stack: string[];
  summary: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  repoUrl?: string;
}

export interface MergedPR {
  id: string;
  number: number;
  repo: string;
  title: string;
  url: string;
  mergedAt: string;
  language: string;
  additions?: number;
  deletions?: number;
  changedFiles?: number;
  summary: string;
  fixesIssue?: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  kind: 'Education' | 'Internship' | 'Open Source' | 'Competition';
  title: string;
  organization: string;
  location?: string;
  detail: string;
  highlight?: string;
}

export interface AchievementItem {
  id: string;
  award: string;
  event: string;
  organizer: string;
  focus: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Santu Patra',
  role: 'AI Engineer',
  location: 'Kolkata, India',
  email: 'santup205@gmail.com',
  phone: '+91 8768823699',
  githubHandle: 'santu8597',
  githubUrl: 'https://github.com/santu8597',
  linkedinUrl: 'https://www.linkedin.com/in/santu-patra-dev/',
  resumePdfUrl: '/assets/aistudio/resume-remote_83330606.pdf',
  headline: 'Production backend systems & applied machine learning.',
  summary:
    'Final-year Computer Science (B.Tech, 2027) AI Engineer focused on production backend infrastructure, low-latency LLM tooling, and applied security classifiers. Built a 99% accurate DistilBERT guard for MCP agents and own CI/CD and Django backend systems for a live internet-infrastructure platform at IIFON.',
};

export const HERO_METRICS = [
  {
    value: '99.0%',
    label: 'Classifier Accuracy',
    context: 'Shinigami DistilBERT on 10k MCP examples',
  },
  {
    value: '5',
    label: 'Merged GitHub PRs',
    context: 'Upstream Rust reliability fixes in mofa-org/mofa',
  },
  {
    value: '4×',
    label: 'First-Place Wins',
    context: 'CU Hacks, Binary, Hack Heritage 3.0 & Ideathon',
  },
  {
    value: '9.0 / 10',
    label: 'B.Tech CSE CGPA',
    context: 'Heritage Institute of Technology · 2023–2027',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shinigami',
    name: 'Shinigami',
    subtitle: 'Machine Learning Classifier for AI-Agent Tool Security',
    category: 'ai-ml',
    categoryLabel: 'ML Security & Middleware',
    stack: [
      'Python',
      'DistilBERT',
      'Hugging Face Transformers',
      'FastAPI',
      'MCP',
      'REST APIs',
    ],
    summary:
      'Real-time security firewall for Model Context Protocol (MCP) tool calls that intercepts prompt injection and unauthorized command execution before reaching agent runtimes.',
    highlights: [
      'Fine-tuned a DistilBERT classifier on 10,000 labeled examples to detect malicious commands directed at MCP tools, reaching 99.0% accuracy, 99% precision/recall on malicious commands, and a 2.2% false-positive rate.',
      'Designed and built a FastAPI middleware layer that evaluates tool calls, prompts, and data flows in real time, blocking prompt injection and unauthorized execution before they reach the agent.',
    ],
    metrics: [
      { label: 'Classification Accuracy', value: '99.0%' },
      { label: 'Malicious Precision / Recall', value: '99%' },
      { label: 'False-Positive Rate', value: '2.2%' },
      { label: 'Training Corpus', value: '10,000' },
    ],
  },
  {
    id: 'phoenix',
    name: 'Phoenix',
    subtitle: 'AI Agent Orchestration Framework',
    category: 'agents-voice',
    categoryLabel: 'Agent Orchestration',
    stack: ['Next.js', 'Vercel AI SDK', 'TypeScript', 'Tailwind CSS', 'OAuth'],
    summary:
      'Modular runtime and deployment framework enabling AI agents to chain external tools dynamically with scoped per-deployment OAuth credential governance.',
    highlights: [
      'Built a framework for deploying AI agents with modular tool execution and dynamic prompt testing, allowing agents to call and chain external tools at runtime.',
      'Designed an OAuth-based configuration layer so agent credentials and tool permissions are scoped and managed securely per deployment.',
    ],
    repoUrl: 'https://github.com/santu8597/phoenix-ai',
  },
  {
    id: 'audiva',
    name: 'Audiva',
    subtitle: 'AI Voice Assistant Platform for Businesses',
    category: 'agents-voice',
    categoryLabel: 'Real-Time Voice AI',
    stack: ['Next.js', 'Gemini API', 'Node.js', 'WebSockets', 'Tailwind CSS'],
    summary:
      'Low-latency voice and text agent platform built on the Gemini API with bidirectional WebSocket streaming and non-technical prompt configuration.',
    highlights: [
      'Built a voice assistant platform on the Gemini API supporting real-time audio and text interaction over WebSockets for customer support, sales, and onboarding workflows.',
      'Added multi-language support and a PDF-based system-prompt editor so non-technical operations teams can reconfigure agent behavior without touching code.',
    ],
  },
];

export const INTERNSHIP = {
  role: 'Backend Developer',
  organization: 'IIFON (India Internet Foundation)',
  platform: 'AIORI Ping — Production Internet-Infrastructure Platform',
  stack: [
    'Python',
    'Django',
    'Django REST Framework',
    'Celery',
    'Docker',
    'GitHub Actions',
    'Self-Hosted Runner',
    'WireGuard VPN',
  ],
  summary:
    'Owned core backend services, asynchronous job reliability, production incident recovery, and containerized CI/CD delivery for a live national DNS and network-resource infrastructure platform.',
  responsibilities: [
    {
      title: 'Core Platform APIs',
      detail:
        'Owned backend development for AIORI Ping, building modular Django and Django REST Framework APIs for DNS and network-resource management.',
    },
    {
      title: 'Asynchronous Task Migration',
      detail:
        'Migrated background job processing from ad-hoc shell scripts to Celery workers, improving reliability and observability of scheduled network tasks.',
    },
    {
      title: 'Production Incident Resolution',
      detail:
        'Diagnosed and resolved a production outage bug causing duplicate worker processes after sudden server shutdowns, restoring clean deployment lifecycles.',
    },
    {
      title: 'Containerized CI/CD Infrastructure',
      detail:
        'Containerized deployments with Docker and migrated releases onto GitHub Actions with a Self-Hosted Runner, replacing a fragile SSH workflow over a private WireGuard VPN.',
    },
  ],
};

export const VERIFIED_MERGED_PRS: MergedPR[] = [
  {
    id: 'mofa-862',
    number: 862,
    repo: 'mofa-org/mofa',
    title: 'fix: add timeout protection to all tool execution paths',
    url: 'https://github.com/mofa-org/mofa/pull/862',
    mergedAt: '2026-03-05T18:19:58Z',
    language: 'Rust',
    additions: 154,
    deletions: 25,
    changedFiles: 6,
    fixesIssue: '#861',
    summary:
      'Replaced bare .await calls in mofa-foundation tool execution with bounded timeout and cancellation wrappers so unresponsive external tools or APIs cannot hang agent pipelines.',
  },
  {
    id: 'mofa-790',
    number: 790,
    repo: 'mofa-org/mofa',
    title: 'fix: eliminate lock contention in DoraChannel async operations',
    url: 'https://github.com/mofa-org/mofa/pull/790',
    mergedAt: '2026-03-03T18:21:25Z',
    language: 'Rust',
    additions: 17,
    deletions: 8,
    changedFiles: 1,
    fixesIssue: '#789',
    summary:
      'Dropped RwLock read guards prior to async DoraChannel::send_p2p() and publish() await points, eliminating lock contention under concurrent agent messaging.',
  },
  {
    id: 'mofa-765',
    number: 765,
    repo: 'mofa-org/mofa',
    title: 'fix: handle RwLock poisoning in metrics collection',
    url: 'https://github.com/mofa-org/mofa/pull/765',
    mergedAt: '2026-03-03T18:13:12Z',
    language: 'Rust',
    additions: 29,
    deletions: 9,
    changedFiles: 2,
    fixesIssue: '#763',
    summary:
      'Prevented monitoring subsystem crashes when an RwLock becomes poisoned after a worker panic by recovering inner state cleanly during metrics collection.',
  },
  {
    id: 'mofa-558',
    number: 558,
    repo: 'mofa-org/mofa',
    title: 'fix: Replace RwLock unwrap() with proper error handling in prompt store',
    url: 'https://github.com/mofa-org/mofa/pull/558',
    mergedAt: '2026-02-27T02:12:05Z',
    language: 'Rust',
    additions: 82,
    deletions: 36,
    changedFiles: 3,
    fixesIssue: '#556',
    summary:
      'Eliminated production panic vectors in the prompt storage layer by replacing direct RwLock .unwrap() calls with structured error propagation.',
  },
  {
    id: 'paperkraft-1',
    number: 1,
    repo: 'santu8597/paperkraft-admin',
    title: 'hashed_password',
    url: 'https://github.com/santu8597/paperkraft-admin/pull/1',
    mergedAt: '2026-05-25T08:20:01Z',
    language: 'TypeScript',
    summary:
      'Implemented cryptographic password hashing across the Paperkraft administration authentication workflow.',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'tl-2026-oss',
    period: 'Feb – May 2026',
    kind: 'Open Source',
    title: 'Upstream Systems Reliability Contributions',
    organization: 'MoFA (Modular Framework for Agents) & OSS',
    location: 'GitHub',
    detail:
      'Shipped 4 merged Rust pull requests to mofa-org/mofa resolving async lock contention, RwLock poisoning panics, and unbounded tool-execution awaits, alongside TypeScript security improvements.',
    highlight: '5 merged PRs upstream & OSS',
  },
  {
    id: 'tl-2025-iifon',
    period: '2025 – Present',
    kind: 'Internship',
    title: 'Backend Developer Intern — AIORI Ping',
    organization: 'IIFON (India Internet Foundation)',
    location: 'Kolkata / Remote',
    detail:
      'Owned backend modules in Django/DRF for DNS and network-resource management, migrated ad-hoc tasks to Celery, resolved duplicate worker shutdown bugs, and modernized deployments to Docker + GitHub Actions Self-Hosted Runners over WireGuard VPN.',
    highlight: 'Production infrastructure & CI/CD ownership',
  },
  {
    id: 'tl-2024-2026-hacks',
    period: '2024 – 2026',
    kind: 'Competition',
    title: '4× Hackathon & Ideathon First-Place Sweep',
    organization: 'CU Hacks · Binary · Hack Heritage 3.0 · Google Developer Campus HITK',
    location: 'West Bengal, India',
    detail:
      'Built and shipped applied AI, agent tooling, and Web3 prototypes under 24–36 hour constraints, securing 1st Rank at CU Hacks, 1st Prize at HITK Ideathon, Winner at Hack Heritage 3.0, and Overall Winner + Web3 Prize at Binary Hackathon.',
    highlight: '4 first-place awards',
  },
  {
    id: 'tl-2023-hitk',
    period: '2023 – 2027',
    kind: 'Education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'Heritage Institute of Technology',
    location: 'Kolkata, India',
    detail:
      'Final-year undergraduate specializing in machine learning, distributed backends, and software systems engineering while leading competitive hackathon teams.',
    highlight: 'CGPA: 9 / 10',
  },
  {
    id: 'tl-2022-cbse',
    period: '2022',
    kind: 'Education',
    title: 'CBSE Class XII — Science & Computer Science',
    organization: 'Amrita Vidyalayam',
    location: 'India',
    detail:
      'Completed senior secondary education with strong foundations in mathematics, physics, and programming.',
    highlight: '85% aggregate',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cu-hacks',
    award: '1st Rank',
    event: 'CU Hacks Hackathon',
    organizer: 'Chandigarh / National Collegiate Track',
    focus: 'End-to-end AI engineering prototype ranked first overall.',
  },
  {
    id: 'ideathon-hitk',
    award: '1st Prize',
    event: 'Ideathon',
    organizer: 'Google Developer Campus, HITK',
    focus: 'Top technical architecture and product pitch among campus teams.',
  },
  {
    id: 'hack-heritage',
    award: 'Winner',
    event: 'Hack Heritage 3.0',
    organizer: 'Heritage Institute of Technology',
    focus: 'Overall hackathon winner for live working system implementation.',
  },
  {
    id: 'binary-hack',
    award: 'Winner & Web3 Prize',
    event: 'Binary Hackathon',
    organizer: 'Annual Inter-College Hackathon',
    focus: 'Won both the main hackathon track and the dedicated Web3 prize.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Machine Learning & AI',
    items: [
      'Machine Learning',
      'Model Fine-Tuning',
      'DistilBERT',
      'Hugging Face Transformers',
      'LLM Application Development',
      'Gemini API',
      'Retrieval-Augmented Generation (RAG)',
      'Prompt Engineering',
    ],
  },
  {
    category: 'Backend Engineering',
    items: [
      'Python',
      'Django',
      'Django REST Framework (DRF)',
      'FastAPI',
      'Celery',
      'Node.js',
      'REST APIs',
      'WebSockets',
      'MongoDB',
      'SQL',
      'Redis',
    ],
  },
  {
    category: 'DevOps & Infrastructure',
    items: [
      'CI/CD',
      'GitHub Actions',
      'Docker',
      'Self-Hosted Runners',
      'systemd',
      'Linux Server Administration',
      'WireGuard VPN',
      'Git',
    ],
  },
  {
    category: 'Frontend & Languages',
    items: ['TypeScript', 'JavaScript', 'Java', 'C', 'React.js', 'Next.js', 'Tailwind CSS', 'HTML / CSS'],
  },
  {
    category: 'Engineering Practices',
    items: [
      'Cross-Functional Collaboration',
      'Agile Workflow',
      'Code Review',
      'Technical Documentation',
      'Production Incident Response',
    ],
  },
];

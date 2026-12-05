export type SkillTier = 'foundational' | 'exposure';

export interface SkillItem {
  name: string;
  qualifier: string;
  tier: SkillTier;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  label: string;
  summary: string;
  exposureNote?: string;
  achievementNote?: string;
  technologies: string[];
  accent: 'indigo' | 'sky' | 'violet';
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  highlight: string;
  description: string;
}

export interface LearningTopic {
  id: string;
  title: string;
  focus: string;
  category: 'Core CS' | 'Backend' | 'AI Systems';
}

export const personalInfo = {
  name: 'Vimala Sri Nimmalapudi',
  shortName: 'Vimala Sri',
  headline: 'Aspiring Software Engineer | AI & Backend Development Enthusiast',
  heroGreeting: "Hi, I'm Vimala Sri Nimmalapudi",
  heroSubheadline:
    'Building my journey in Software Engineering, AI and Backend Development.',
  heroDescription:
    "I'm a second-year B.Tech student exploring software development and AI-powered applications. I enjoy learning through projects and building solutions that solve practical problems.",
  email: 'vimalasri7711@gmail.com',
  phone: '8877558893',
  linkedin: 'https://www.linkedin.com/in/vimala-sri-nimmalapudi-403430385',
  github: 'https://github.com/vimalasri31991',
  education: {
    degree: 'B.Tech',
    institution: 'KL University',
    currentYear: 'Second Year',
    expectedGraduation: '2029',
    specialization: 'Agentic AI and Autonomous Mobility',
    specializationStatus: 'Specialization coursework not yet started',
  },
  contactHeading: "Let's Connect",
  contactDescription:
    "I'm always interested in learning, collaborating and exploring opportunities in software engineering and AI.",
  footerText: 'Designed and built by Vimala Sri Nimmalapudi',
} as const;

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Exploring', href: '#exploring' },
  { label: 'Contact', href: '#contact' },
] as const;

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages and problem-solving foundations',
    items: [
      { name: 'Python', qualifier: 'Fundamentals', tier: 'foundational' },
      { name: 'Java', qualifier: 'Fundamentals', tier: 'foundational' },
      { name: 'JavaScript', qualifier: 'Foundational', tier: 'foundational' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Frontend structure, styling, and typed UI exposure',
    items: [
      { name: 'HTML', qualifier: 'Foundational', tier: 'foundational' },
      { name: 'CSS', qualifier: 'Foundational', tier: 'foundational' },
      { name: 'React', qualifier: 'Project Exposure', tier: 'exposure' },
      { name: 'TypeScript', qualifier: 'Project Exposure', tier: 'exposure' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    subtitle: 'APIs, relational querying, and managed data services',
    items: [
      { name: 'FastAPI', qualifier: 'Basic Exposure', tier: 'exposure' },
      { name: 'SQL', qualifier: 'Foundational', tier: 'foundational' },
      { name: 'Supabase', qualifier: 'Project Exposure', tier: 'exposure' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    subtitle: 'Applied retrieval workflows and model fundamentals',
    items: [
      {
        name: 'Machine Learning Fundamentals',
        qualifier: 'Fundamentals',
        tier: 'foundational',
      },
      {
        name: 'LLM Application Exposure',
        qualifier: 'Project Exposure',
        tier: 'exposure',
      },
      {
        name: 'Retrieval-Augmented Generation (RAG)',
        qualifier: 'Project Exposure',
        tier: 'exposure',
      },
      {
        name: 'Embeddings',
        qualifier: 'Project Exposure',
        tier: 'exposure',
      },
    ],
  },
];

export const featuredProjects: ProjectItem[] = [
  {
    id: 'civiclens-ai',
    title: 'CivicLens AI',
    label: 'Academic Project',
    summary:
      'An AI-assisted civic reporting platform designed to help citizens report public infrastructure and civic issues and support authorities in reviewing reports.',
    exposureNote:
      'Project exposure includes application integration, backend API work, authentication, database integration and deployment troubleshooting.',
    technologies: [
      'React',
      'TypeScript',
      'FastAPI',
      'Supabase',
      'Gemini Vision',
      'Leaflet',
    ],
    accent: 'indigo',
  },
  {
    id: 'rag-hr-qa',
    title: 'RAG-Based HR Document Question Answering',
    label: 'Academic Project',
    summary:
      'A retrieval-augmented question-answering project based on HR policy documents. The workflow involved document processing, chunking, embeddings, retrieval and generating answers from relevant information.',
    achievementNote: 'NxtWave Kaggle Intelligent RAG project – Score: 86',
    technologies: ['Python', 'Embeddings', 'Document Processing', 'RAG'],
    accent: 'sky',
  },
  {
    id: 'mediroute',
    title: 'MediRoute',
    label: 'Academic Project',
    summary:
      'A Java console-based academic project concept involving medicine search, hospitals, warehouses, inventory, demand analysis and route/network analysis.',
    technologies: [
      'Java',
      'CSV Handling',
      'Searching Algorithms',
      'Graph Algorithms',
    ],
    accent: 'violet',
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 'sih-internal',
    title: 'Smart India Hackathon (SIH) – Internal Round Certificate',
    issuer: 'Smart India Hackathon (Internal Round)',
    highlight: 'Certified Participant',
    description:
      'Recognized with an Internal Round Certificate for participating in the Smart India Hackathon problem-solving round.',
  },
  {
    id: 'nxtwave-rag',
    title: 'NxtWave Kaggle Intelligent RAG Project',
    issuer: 'NxtWave × Kaggle',
    highlight: 'Score: 86',
    description:
      'Evaluated on building a retrieval-augmented generation pipeline for HR policy document question answering.',
  },
];

export const learningTopics: LearningTopic[] = [
  {
    id: 'python',
    title: 'Python Programming',
    focus: 'Strengthening core language fluency, clean scripting, and problem-solving patterns.',
    category: 'Core CS',
  },
  {
    id: 'dsa-java',
    title: 'Data Structures and Algorithms using Java',
    focus: 'Building foundational problem-solving skills with arrays, trees, graphs, and searching.',
    category: 'Core CS',
  },
  {
    id: 'backend-dev',
    title: 'Backend Development',
    focus: 'Understanding RESTful API design, request handling, authentication, and data persistence.',
    category: 'Backend',
  },
  {
    id: 'fastapi',
    title: 'FastAPI',
    focus: 'Learning typed API endpoints, validation, and structuring lightweight Python services.',
    category: 'Backend',
  },
  {
    id: 'llm-fundamentals',
    title: 'LLM Fundamentals',
    focus: 'Studying how language models work, prompting patterns, and practical application constraints.',
    category: 'AI Systems',
  },
  {
    id: 'rag-semantic-search',
    title: 'RAG and Semantic Search',
    focus: 'Exploring chunking strategies, vector embeddings, and grounded document retrieval.',
    category: 'AI Systems',
  },
  {
    id: 'ai-agents',
    title: 'AI Agents and Tool Calling',
    focus: 'Learning how structured tool invocation and multi-step reasoning workflows are designed.',
    category: 'AI Systems',
  },
];

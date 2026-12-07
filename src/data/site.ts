/**
 * Personal details and links: the one place to edit identity, contact info and copy.
 *
 * Values wrapped in `PLACEHOLDER(...)` are not real yet. The UI marks them so they
 * can't ship unnoticed: replace each with the real value.
 */

export const PLACEHOLDER = (hint: string) => `__PLACEHOLDER__:${hint}`
export const isPlaceholder = (v?: string | null) => !v || v.startsWith('__PLACEHOLDER__')

export const site = {
  name: 'Anirudh S.K.',
  wordmark: 'ANIRUDH.S.K',
  headline: 'Software Engineer | AI/ML Engineer | Cloud & Distributed Systems',
  location: 'Chennai, India',
  availability: 'Open to Internship Opportunities',

  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Vellore Institute of Technology, Chennai',
    short: 'VIT Chennai',
    start: 'Aug 2023',
    end: 'May 2027',
    location: 'Chennai, India',
  },

  links: {
    email: 'skanirudh05@gmail.com',
    linkedin: 'https://www.linkedin.com/in/anirudh-s-k-a4a232352/',
    // Taken from the git remote of the auction project
    github: 'https://github.com/Anirudh-SK2808',
    // Drop your resume at public/resume.pdf
    resume: '/resume.pdf',
  },
} as const

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

export const interests = [
  {
    n: '01',
    title: 'Software Engineering',
    body: 'Building scalable applications, APIs, backend services, and modern full-stack experiences.',
    tags: ['APIs', 'Backend', 'Full-stack'],
  },
  {
    n: '02',
    title: 'Artificial Intelligence',
    body: 'Developing applied ML systems, intelligent automation, computer vision, and data-driven applications.',
    tags: ['Applied ML', 'Vision', 'Automation'],
  },
  {
    n: '03',
    title: 'Cloud & Distributed Systems',
    body: 'Exploring containerization, orchestration, cloud infrastructure, monitoring, and reliable distributed architectures.',
    tags: ['Containers', 'Orchestration', 'Reliability'],
  },
] as const

/** Work experience, newest first. Source: resume (Anirudh-S.K-Resume.pdf). */
export const experience = [
  {
    role: 'AI/ML Intern (Junior Python Developer)',
    company: 'Neurealm',
    location: 'Chennai, India',
    start: 'Jun 2026',
    end: 'Jul 2026',
    about:
      'AI-first technology services company specialising in digital engineering, AI-driven solutions and intelligent automation.',
    points: [
      'Developed Generative AI applications using LLMs and Python-based AI frameworks.',
      'Built RAG pipelines with embeddings, vector databases and retrieval mechanisms.',
      'Developed agentic AI workflows with autonomous agents, tool integration and multi-step task execution.',
      'Integrated LLM APIs and applied prompt engineering to improve response quality and system performance.',
      'Supported backend development, API integration and deployment of scalable AI solutions.',
    ],
    tags: ['Python', 'LLMs', 'RAG', 'Vector databases', 'Agentic AI', 'Prompt engineering'],
  },
] as const

export const journey = [
  {
    year: '2023',
    title: 'The Beginning',
    body: 'Started Computer Science Engineering at VIT Chennai.',
  },
  {
    year: '2024',
    title: 'Building Foundations',
    body: 'Developed foundations in programming, data structures, algorithms, and software development.',
  },
  {
    year: '2025',
    title: 'Exploring Engineering',
    body: 'Expanded into full-stack development, machine learning, and cloud technologies.',
  },
  {
    year: '2026',
    title: 'Building Intelligent Systems',
    body: 'Focused on AI-powered applications, computer vision, cloud-native infrastructure, and distributed systems.',
    current: true,
  },
  {
    year: '2027',
    title: 'Moving Forward',
    body: 'Targeting professional software engineering and AI/ML opportunities.',
    future: true,
  },
] as const

export const exploring = [
  { label: 'Data Structures and Algorithms', mono: 'dsa' },
  { label: 'Advanced Machine Learning', mono: 'ml.advanced' },
  { label: 'Deep Learning', mono: 'dl' },
  { label: 'Cloud Architecture', mono: 'cloud.arch' },
  { label: 'Distributed Systems', mono: 'dist.sys' },
  { label: 'Competitive Programming', mono: 'cp' },
] as const

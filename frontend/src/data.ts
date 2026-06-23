import { Project, SkillCategory, Stat } from './types';

export const statsData: Stat[] = [
  { id: 'experience', label: 'Years of Experience', value: 17, suffix: '+' },
  { id: 'projects', label: 'Projects Delivered', value: 8, suffix: '+' },
  { id: 'delivery', label: 'Solo Delivery Rate', value: 100, suffix: '%' },
  { id: 'response', label: 'Avg Response Time', value: 4, suffix: 'ms' },
];

export const heroStats: Stat[] = [
  { id: 'count-years', label: 'Years of R&D', value: 17, suffix: '+' },
  { id: 'count-projects', label: 'Solo Delivered Projects', value: 8, suffix: '' },
  { id: 'count-api', label: 'API Endpoints', value: 500, suffix: '+' },
  { id: 'count-test', label: 'Test Cases', value: 1500, suffix: '+' },
];

// Certifications & Awards data (customize with your own certifications)
export const certificatesData = [
  {
    id: 'cert-1',
    title: 'Certificate of Excellence',
    issuer: 'Company Name',
    date: '2023-03',
    imageUrl: '/certificates/cert-1.svg',
    credentialUrl: '#',
  },
  {
    id: 'cert-2',
    title: 'Outstanding Achievement Award',
    issuer: 'Company Name',
    date: '2022-03',
    imageUrl: '/certificates/cert-2.svg',
    credentialUrl: '#',
  },
  {
    id: 'cert-3',
    title: 'Best Instructor Award',
    issuer: 'Company Name',
    date: '2022-06',
    imageUrl: '/certificates/cert-3.svg',
    credentialUrl: '#',
  },
  {
    id: 'cert-4',
    title: 'Technical Excellence Award',
    issuer: 'Company Name',
    date: '2021-06',
    imageUrl: '/certificates/cert-4.svg',
    credentialUrl: '#',
  },
  {
    id: 'cert-5',
    title: '5-Year Service Award',
    issuer: 'Company Name',
    date: '2020-06',
    imageUrl: '/certificates/cert-5.svg',
    credentialUrl: '#',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'architecture',
    name: 'Full-Stack Architecture',
    icon: 'architecture',
    description: 'Design highly scalable distributed systems using DDD principles and event-driven microservices.',
    skills: [
      { name: 'Layered Architecture & DDD', percentage: 95 },
      { name: 'Microservices / Monorepo', percentage: 90 },
    ],
    tags: ['FastAPI', 'Spring Boot', 'MySQL 8.0', 'Redis 7'],
  },
  {
    id: 'ai-llm',
    name: 'AI/LLM Engineering',
    icon: 'neurology',
    description: 'End-to-end AI Pipeline design: RAG retrieval, knowledge graphs, multi-LLM strategy patterns, and Agent integration.',
    skills: [
      { name: 'RAG & Knowledge Graphs', percentage: 92 },
      { name: 'Agent Interactions', percentage: 88 },
    ],
    tags: ['BM25', 'NetworkX', 'Deepseek/Claude', 'SSE Streaming'],
  },
  {
    id: 'devops',
    name: 'Performance & DevOps',
    icon: 'settings_input_component',
    description: 'N+1 optimization, async parallel processing, caching strategies, and deep database connection pool tuning. Docker one-click deployment, Prometheus + Grafana observability.',
    skills: [
      { name: 'Extreme Performance Optimization', percentage: 94 },
      { name: 'Multi-Platform CI/CD & Ops', percentage: 87 },
    ],
    tags: ['Docker', 'CI/CD', 'Nginx', 'Prometheus', 'Grafana'],
  },
  {
    id: 'security',
    name: 'Security Engineering',
    icon: 'security',
    description: 'JWT dual-token mechanism, HttpOnly cookies with seamless refresh. HMAC API signature replay prevention and integrity verification.',
    skills: [
      { name: 'Authentication & Security', percentage: 91 },
      { name: 'API Anti-Replay & Access Control', percentage: 93 },
    ],
    tags: ['PBKDF2', 'Rate Limiting', 'CSP', 'JWT'],
  },
];

export const projectsData: Project[] = [
  {
    id: 'project-1',
    title: 'Data Platform',
    subtitle: 'AI Knowledge Retrieval + Knowledge Graph Visualization',
    category: 'healthcare',
    tags: ['FastAPI', 'Vue 3', 'NetworkX', 'D3.js'],
    description: 'A comprehensive data platform integrating multi-dimensional data with AI-powered Q&A and knowledge graph visualization.',
    achievements: [
      'Built custom BM25 search engine with bigram tokenization',
      'NetworkX-based knowledge graph with 5 node types and 7 relationships',
      'Multi-provider LLM strategy with graceful degradation'
    ],
    metrics: [
      { label: 'Delivery', value: '3 Weeks Solo' },
      { label: 'API Scale', value: '44 Endpoints' },
      { label: 'Test Cases', value: '456 Tests' }
    ],
    imageUrl: '/certificates/cert-1.svg',
    websiteUrl: '#',
  },
  {
    id: 'project-5',
    title: 'Mobile AI App',
    subtitle: 'Cross-Platform Mobile App with LLM Integration',
    category: 'healthcare',
    tags: ['Taro 4', 'Zustand', 'React 18'],
    description: 'A cross-platform mobile application integrating LLM capabilities for intelligent document processing and user workflow automation.',
    achievements: [
      'Built 2,500+ lines of high-performance adaptive Agent-UI components with SSE streaming',
      'End-to-end AI Pipeline: document parsing, domain recommendation, automated PDF generation'
    ],
    metrics: [
      { label: 'Client Code', value: '2,500 Lines UI' },
      { label: 'Platforms', value: 'WeChat / Douyin Mini' },
      { label: 'Parse Speed', value: '50ms First Paint' }
    ],
    imageUrl: '/certificates/cert-5.svg',
  },
  {
    id: 'project-7',
    title: 'ERP System',
    subtitle: 'Enterprise Resource Planning with Multi-Module Architecture',
    category: 'saas',
    tags: ['Spring Boot 3', 'Java 17', 'MySQL'],
    description: 'A comprehensive ERP system with Maven multi-module design, supporting full-cycle production tracking and cost accounting.',
    achievements: [
      '10 highly-cohesive Maven sub-modules with horizontal scaling support',
      'Multi-stage automatic traceability engine for material tracking'
    ],
    metrics: [
      { label: 'Workflows', value: '17 Standard Processes' },
      { label: 'Precision', value: '0.001g Tracking' },
      { label: 'Compliance', value: '100% Audit Rate' }
    ],
    imageUrl: '/certificates/cert-2.svg',
  },
];

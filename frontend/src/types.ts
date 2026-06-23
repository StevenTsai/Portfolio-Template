export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'healthcare' | 'ai' | 'saas';
  tags: string[];
  description: string;
  achievements: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  imageUrl: string;
  architectureDetails?: string;
  readOnlyCode?: string;
  websiteUrl?: string;
  galleryImages?: string[];
}

export interface Skill {
  name: string;
  percentage: number;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  skills: Skill[];
  tags: string[];
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: string;
  readTime: number;
  content: string;
}

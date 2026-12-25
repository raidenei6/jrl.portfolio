export interface Project {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  thumbnail: string | null;
  gallery: string[];
  technologies: string[];
  category: string[];
  githubUrl: string;
  liveUrl: string | null;
  featured: boolean;
  role: string | null;
  objectives: string[];
  features: string[];
  developmentProcess:
    | string
    | Array<{
        title: string;
        description: string;
      }>
    | null;
  challenges: string[];
  solutions: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  technologies: Array<{
    name: string;
    mark: string;
  }>;
}

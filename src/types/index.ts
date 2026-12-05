export type Category = "Full Stack" | "Data Engineering" | "Backend" | "DevOps";

export interface TechnicalSection {
  title: string;
  body: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  categories: Category[];
  technologies: string[];
  thumbnail: string;
  imageAlt: string;
  company?: string;
  year?: string;
  role?: string;
  caseStudy?: "enterprise";
  metrics?: { value: string; label: string }[];
  chunkExample?: { source: string; bucket: string };
  gallery?: { src: string; alt: string; caption?: string }[];
  githubUrl?: string;
  liveUrl?: string;
  overview?: string;
  features?: string[];
  architecture?: TechnicalSection[];
  architectureDiagrams?: { src: string; alt: string }[];
  implementation?: TechnicalSection[];
  decisions?: TechnicalSection[];
  challenges?: TechnicalSection[];
  attribution?: string;
  featured: boolean;
  published: true;
  accent: string;
}

export interface ProjectDraft {
  id: string;
  slug: string;
  title: string;
  published: false;
}

export interface Experience {
  current?: boolean;
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface Profile {
  name: string;
  location: string;
  intro: string;
  email?: string;
  github?: string;
  linkedin?: string;
  cvUrl?: string;
}

export interface SectionHeading {
  title: string;
  titleAccent: string;
  intro: string;
}

export interface PortfolioConfig {
  profile: Profile;
  site: { title: string; description: string; footer: string };
  navigation: { label: string; href: string }[];
  hero: {
    greeting: string;
    name: string;
    headline: string;
    portrait: string;
    portraitAlt: string;
    portraitLabel: string;
    sticker: string;
    disciplines: string[];
  };
  work: SectionHeading;
  about: {
    heading: string;
    headingAccent: string;
    lead: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  experienceSection: SectionHeading;
  experience: Experience[];
  skillsSection: SectionHeading;
  skills: {
    title: string;
    icon: "workflow" | "server" | "code" | "database" | "terminal";
    items: string[];
    learning?: string;
  }[];
  contact: { heading: string; headingAccent: string; intro: string };
  projects: (Project | ProjectDraft)[];
}

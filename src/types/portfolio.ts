export type ThemePreference = "dark" | "light";
export type ResolvedTheme = "dark" | "light";

export interface SocialLink {
  id: "github" | "linkedin" | "leetcode" | "email" | "phone" | "portfolio-v1";
  label: string;
  handle: string;
  href: string;
  external: boolean;
  description: string;
}

export interface Profile {
  fullName: string;
  monogram: string;
  tagline: string;
  role: string;
  status: string;
  heroIntro: string;
  heroStatement: string;
  heroSubheadline: string;
  degree: string;
  institution: string;
  location: string;
  educationDuration: string;
  expectedGraduation: string;
  email: string;
  emailHref: string;
  phone: string;
  phoneHref: string;
  githubUsername: string;
  leetcodeUsername: string;
  resumePath: string;
  resumeFileName: string;
  profilePhotoPath: string;
  previousPortfolioUrl: string;
  careerInterests: string[];
  bioShort: string;
  bioParagraphs: {
    id: string;
    label: string;
    title: string;
    content: string;
  }[];
  engineeringPhilosophy: string[];
  socialLinks: SocialLink[];
}

export interface NavigationItem {
  label: string;
  href: string;
  sectionId?: string;
  description?: string;
}

export type SkillCategoryId =
  | "all"
  | "languages"
  | "frontend"
  | "backend"
  | "database"
  | "ai"
  | "core"
  | "tools"
  | "professional";

export interface Skill {
  id: string;
  name: string;
  category: Exclude<SkillCategoryId, "all">;
  levelNote?: string;
  summary: string;
  relatedProjects?: string[];
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, "all">;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  summary: string;
  technologies: string[];
}

export interface Project {
  id: string;
  slug: "agricare-ai" | "car-to-car-emergency";
  number: string;
  name: string;
  shortName: string;
  year: string;
  category: string;
  featured: boolean;
  problemStatement: string;
  summary: string;
  overview: string;
  solutionOverview: string;
  technologies: string[];
  highlights: string[];
  conceptualDisclaimer: string;
  architectureNodes: ArchitectureNode[];
  technicalConsiderations: string[];
  futureEnhancements: string[];
  repositoryUrl?: string;
  liveDemoUrl?: string;
}

export interface Internship {
  id: string;
  role: string;
  organization: string;
  type: "Internship";
  duration?: string;
  location?: string;
  focusTag: string;
  summary: string;
  responsibilities?: string[];
  technologies?: string[];
}

export interface Training {
  id: string;
  program: string;
  institution: string;
  type: "Training";
  duration?: string;
  domain: string;
  summary: string;
}

export interface Education {
  id: string;
  institution: string;
  qualification: string;
  duration: string;
  location: string;
  level: string;
  note?: string;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  badge: string;
  metricValue?: string;
  metricLabel?: string;
  featured?: boolean;
  summary: string;
  details: string[];
  linkHref?: string;
  linkLabel?: string;
}

export type CertificationIssuer = "All" | "NPTEL" | "HackerRank" | "Oracle";

export interface Certification {
  id: string;
  title: string;
  issuer: Exclude<CertificationIssuer, "All">;
  classification?: string;
  note?: string;
  category: string;
  verificationUrl?: string;
  certificateFile?: string;
  summary: string;
}

export interface HighlightMetric {
  id: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: string;
  detail: string;
  sourceNote: string;
  featured?: boolean;
  href?: string;
}

export interface JourneyItem {
  id: string;
  kind: "Education" | "Training" | "Internship" | "Project" | "Achievement";
  title: string;
  organization: string;
  date?: string;
  summary: string;
}

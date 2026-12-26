export interface WorkEntry {
  company: string;
  href: string;
  title: string;
  location: string;
  badges: readonly string[];
  /** "Mon YYYY" or "Month YYYY" */
  start: string;
  /** Same, or "Present" */
  end: string;
  /** Bullets separated by newlines, each starting with "• " */
  description: string;
  logoUrl?: string;
  /** Share of the logo tile the mark fills; 1 for marks with their own ground */
  logoScale?: number;
  /** Name shown on the page when it differs from `company` */
  heading?: string;
  /** One first-person line for the home page */
  note?: string;
  /** Older role: one line, with the bullets behind a disclosure */
  compact?: boolean;
}

export interface EducationEntry {
  school: string;
  degree: string;
  href: string;
  logoUrl?: string;
  logoScale?: number;
  start: string;
  end: string;
}

export interface ProjectBenchmark {
  label: string;
  runs: readonly { tool: string; ms: number; value: string }[];
}

export interface Project {
  title: string;
  year: string;
  description: string;
  /** What the whole entry opens */
  href: string;
  image?: string;
  darkImage?: string;
  benchmark?: ProjectBenchmark;
  links: readonly { label: string; href: string }[];
}

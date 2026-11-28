export interface Deadline {
  id: string;
  title: string;
  category: "financial" | "housing" | "academic" | "co-op" | "orientation" | "residence" | "international";
  startDate: string;
  endDate?: string;
  deadlineType: "action" | "event";
  appliesTo: string;
  description: string;
  sourceLabel: string;
  sourceUrl: string;
  verified: boolean;
  lastVerified: string;
  priority: "high" | "normal";
}

export interface Resource {
  title: string;
  description: string;
  category: string;
  url: string;
  official: boolean;
}

export interface Project {
  name: string;
  description: string;
  authors?: string[]; // Names or GitHub handles
  repoUrl?: string;
  demoUrl?: string;
  tags: string[];
  featured: boolean;
}

export interface CourseAssessment {
  name: string;
  weight: string;
  detail?: string;
}

export interface CourseGradingScheme {
  name?: string;
  assessments: CourseAssessment[];
  note?: string;
}

export interface CourseHighlight {
  label: string;
  value: string;
}

export type CourseTerm = "1A" | "1B";

export interface CourseSource {
  label: string;
  url: string;
}

export interface Course {
  code: string;
  slug: string;
  title: string;
  term: CourseTerm;
  /** Completes "Based on the …", e.g. "Fall 2025 outline". */
  basis: string;
  /** The main "read the original" link shown on cards and the guide header. */
  primarySource: CourseSource;
  /** Every other source this guide draws on. */
  extraSources?: CourseSource[];
  /** Shown as a call for contributors when part of the guide can't be verified publicly yet. */
  gapsNote?: string;
  summary: string;
  overview: string;
  highlights: CourseHighlight[];
  topics: string[];
  outcomes: string[];
  gradingSchemes: CourseGradingScheme[];
  gradingNotes: string[];
  materials: string[];
  workload: string[];
  policies: string[];
}

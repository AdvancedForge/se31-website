// First co-op search (Spring 2027 work term). Every claim carries its source so
// contributors can re-check it; re-verify each recruiting term.

export interface CoopSource {
  label: string;
  url: string;
}

export interface CoopStep {
  title: string;
  points: string[];
  source: CoopSource;
}

export const COOP_META = {
  workTerm: "Spring 2027",
  workTermDates: "May 10 – Aug 20, 2027 (suggested dates)",
  lastVerified: "2026-11-28",
};

const SRC = {
  firstYear: { label: "Engineering — First-year co-op", url: "https://uwaterloo.ca/engineering/undergraduate-students/co-op-experience/first-year-co-op" },
  dates: { label: "Co-op — Important dates", url: "https://uwaterloo.ca/co-operative-education/important-dates" },
  cfe: { label: "Co-op Fundamentals for Engineering", url: "https://uwaterloo.ca/engineering/undergraduate-students/co-op-experience/co-op-fundamentals-engineering-cfe" },
  rank: { label: "Co-op — Rankings and match", url: "https://uwaterloo.ca/co-operative-education/find-job/fcs/rank-match" },
  conflicts: { label: "Co-op — Interview conflicts", url: "https://uwaterloo.ca/co-operative-education/find-your-co-op-job/find-job-waterlooworks/interview/interview-conflicts" },
  aoj: { label: "Co-op — Arrange your own job", url: "https://uwaterloo.ca/co-operative-education/find-job/external/aoj" },
  fee: { label: "Co-op — Your co-op fee", url: "https://uwaterloo.ca/co-operative-education/your-co-op-fee" },
  pd: { label: "Engineering — Professional development", url: "https://uwaterloo.ca/engineering/undergraduate-students/co-op-experience/professional-development" },
  resume: { label: "EngSoc — Résumé critiques", url: "https://www.engsoc.uwaterloo.ca/resources/resume-help/resume-critiques/" },
} satisfies Record<string, CoopSource>;

export const COOP_STEPS: CoopStep[] = [
  {
    title: "Polish your résumé",
    points: [
      "Revisit your CFE material from GENE 119.",
      "Get it reviewed: EngSoc résumé critiques or a career advisor.",
      "Upload it to WaterlooWorks before postings open Jan 9.",
    ],
    source: SRC.cfe,
  },
  {
    title: "Apply",
    points: [
      "Cycle 1 Posting A: up to 50 applications. Posting B: 100 total. Cycle 2: 500 total.",
      "Applications close at 9 a.m., not midnight.",
      "4-month jobs only in first year.",
    ],
    source: SRC.dates,
  },
  {
    title: "Interview",
    points: [
      "Cycle 1 interviews: Jan 22 – Feb 9. None during Reading Week.",
      "Clash with a class or test? Submit WaterlooWorks form 5009. Don't contact the employer.",
      "Instructors don't have to move a test for an interview.",
    ],
    source: SRC.conflicts,
  },
  {
    title: "Rank (matches are binding)",
    points: [
      "Rank your top choice 1. Multiple 1s get picked at random.",
      "Ranking a job 10 can still match you. Use “Not Interested” to rule it out.",
      "No rankings submitted means everything is ranked 10.",
    ],
    source: SRC.rank,
  },
  {
    title: "No match? Keep going",
    points: [
      "Cycle 2 posts daily from Feb 13; the last match is Apr 2.",
      "From Apr 5, keep applying; employers make direct offers.",
    ],
    source: SRC.dates,
  },
  {
    title: "Found your own job?",
    points: [
      "Submit the AOJ form within 7 days of accepting, with proof.",
      "This removes your active WaterlooWorks applications. Credit isn't guaranteed.",
    ],
    source: SRC.aoj,
  },
];

/** Student-written guides recommended by the cohort. */
export const COOP_GUIDES: CoopSource[] = [
  { label: "Co-op Résumé Guide", url: "https://docs.google.com/document/d/1Qh0Jp70ce2ParzsWV4TizEAvGyTrDO5WfkacxrHjTFs/edit?usp=sharing" },
  { label: "Co-op Process Guide", url: "https://docs.google.com/document/d/12qFdJfc2ve2jIFIFHqtIzx0qkN6I5H43kfLo0OQ1X_A/edit?tab=t.0" },
];

export const COOP_FACTS: Array<{ label: string; value: string; detail: string; source: CoopSource }> = [
  {
    label: "Co-op fee",
    value: "$836 per term",
    detail: "Charged 8 times, starting in 1A.",
    source: SRC.fee,
  },
  {
    label: "Your stream",
    value: "Stream 8",
    detail: "First work term starts in May.",
    source: SRC.firstYear,
  },
  {
    label: "During the work term",
    value: "PD 19",
    detail: "Auto-enrolled during your first work term, online.",
    source: SRC.pd,
  },
];

export const COOP_HELP: Array<{ title: string; detail: string; url: string }> = [
  {
    title: "CEE Hub",
    detail: "519-888-4026 · ceehub@uwaterloo.ca · Tatham Centre",
    url: SRC.conflicts.url,
  },
  {
    title: "Your co-op advisor",
    detail: "Your assigned advisor, for search strategy.",
    url: "https://uwaterloo.ca/co-operative-education/contact-co-operative-education/your-co-op-advisors",
  },
  {
    title: "Career advisors",
    detail: "Résumé and interview help.",
    url: "https://uwaterloo.ca/career-development/appointments-drop-ins",
  },
  {
    title: "EngSoc résumé critiques",
    detail: "Upper-years review your résumé.",
    url: SRC.resume.url,
  },
];

// Practical tips for the cohort. Seeded with tips drawn from verified sources;
// add your own by pull request. Student tips should set `author` and may skip `source`.

export type TipTopic = "1B courses" | "Co-op" | "Campus life";

export interface Tip {
  topic: TipTopic;
  text: string;
  /** Who shared it, for student-written tips. */
  author?: string;
  source?: { label: string; url: string };
}

export const TIP_TOPICS: TipTopic[] = ["1B courses", "Co-op", "Campus life"];

const OUTLINE = (course: string, slug: string) => ({ label: `${course} guide`, url: `courses/${slug}` });

export const TIPS: Tip[] = [
  { topic: "1B courses", text: "All four midterms land Feb 22–26, the week after Reading Week. Plan your Reading Week around them.", source: { label: "Timetable", url: "timetable" } },
  { topic: "1B courses", text: "ECE 124 labs are done in pairs from your lab section. Sign up for a group on LEARN in week 2, or one is assigned to you.", source: OUTLINE("ECE 124", "ece-124") },
  { topic: "1B courses", text: "ECE 124 labs only count for their full 30% if your exam average is at least 55%.", source: OUTLINE("ECE 124", "ece-124") },
  { topic: "1B courses", text: "MATH 119 tutorial problem sets are handed in at the end of tutorial, with no extensions. Only your best 8 of 10 count.", source: OUTLINE("MATH 119", "math-119") },
  { topic: "1B courses", text: "CS 138: missing more than two assignments, for any reason, means no credit for the course. A0 is worth 0% but mandatory.", source: OUTLINE("CS 138", "cs-138") },
  { topic: "1B courses", text: "If you put CS 138 solutions on GitHub, make the repo private before you push.", source: OUTLINE("CS 138", "cs-138") },
  { topic: "1B courses", text: "Older editions of the ECE 140 textbook are fine, but practice problem numbers may not match.", source: OUTLINE("ECE 140", "ece-140") },
  { topic: "1B courses", text: "Your communication course needs at least 60% to count.", source: { label: "Courses", url: "courses#term-1b" } },
  { topic: "Co-op", text: "WaterlooWorks applications close at 9 a.m. on the deadline day, not midnight.", source: { label: "Co-op", url: "co-op" } },
  { topic: "Co-op", text: "Ranking a job 10 can still match you with it. Use “Not Interested” for jobs you'd never take.", source: { label: "Co-op", url: "co-op" } },
  { topic: "Co-op", text: "Interview clashing with a test? Use WaterlooWorks form 5009 instead of emailing the employer.", source: { label: "Co-op", url: "co-op" } },
  { topic: "Campus life", text: "A self-declared absence can only be used once per term, for up to 2 days. Save it for when you need it.", source: { label: "Help", url: "help#absences" } },
  { topic: "Campus life", text: "The SE lab in DC 2577 is open 24 hours for 1st and 2nd years.", source: { label: "Help", url: "help#spaces" } },
];

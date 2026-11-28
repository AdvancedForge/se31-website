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
    title: "Get your résumé ready",
    points: [
      "You covered résumés, WaterlooWorks and interviews in Co-op Fundamentals for Engineering (CFE) during GENE 119 in the fall. Revisit those materials now.",
      "Get a second opinion: EngSoc runs résumé critiques, and Waterloo's career advisors take appointments and drop-ins.",
      "Upload your résumé to WaterlooWorks before the first postings go up on January 9.",
    ],
    source: SRC.cfe,
  },
  {
    title: "Apply on WaterlooWorks",
    points: [
      "Jobs go up in rounds. Cycle 1 Posting A (Jan 9–19) allows up to 50 applications.",
      "Posting B (Jan 20–26) raises the cap to 100 in total, and Cycle 2 (from Feb 13) to 500 in total. Earlier applications count toward these totals.",
      "Applications close at 9 a.m. ET on the deadline day, not at midnight.",
      "First-year students can only take 4-month jobs. 8-month jobs aren't permitted in first year.",
    ],
    source: SRC.dates,
  },
  {
    title: "Handle interviews and clashes",
    points: [
      "Cycle 1 interviews run Jan 22 – Feb 9. There are no interviews during Reading Week.",
      "If an interview clashes with a class or midterm, submit WaterlooWorks form 5009 (“Interview Conflict – Request Alternate Time”). Don't contact the employer yourself; co-op staff reschedule on your behalf.",
      "Instructors don't have to move a test for an interview. Several 1B outlines say outright that a co-op interview isn't a valid reason to miss one.",
      "No update by 4:30 p.m. the business day before? Contact the CEE Hub (details below).",
    ],
    source: SRC.conflicts,
  },
  {
    title: "Rank carefully: a match is binding",
    points: [
      "After interviews, employers rank you: “1 (Offer)”, “Ranked” (2–10), or “Not Ranked”. You rank them back.",
      "Rank the job you want most as 1. If you rank several offers as 1, WaterlooWorks picks one at random.",
      "Ranking a job 10 does not stop you being matched with it. To guarantee you won't be matched with a job, use “Not Interested” (up to ten per term, with a reason).",
      "If you don't submit rankings, every job is ranked 10 for you. Once matched, you're considered employed and must honour the match.",
    ],
    source: SRC.rank,
  },
  {
    title: "No match yet? Keep going",
    points: [
      "Cycle 2 posts new jobs daily from Feb 13, and Cycle 3 runs in late March. The last match is April 2.",
      "From April 5, hiring is continuous: keep applying, and employers contact you directly with offers.",
      "Not matching in Cycle 1 is normal, and the later cycles exist for exactly that. Talk to your co-op advisor if you're unsure what to change.",
    ],
    source: SRC.dates,
  },
  {
    title: "Found a job yourself?",
    points: [
      "Submit the Arrange Your Own Job (AOJ) form in WaterlooWorks within 7 days of accepting the offer, with proof of acceptance.",
      "Submitting it removes your active WaterlooWorks applications. Review usually takes about 7 business days, and credit isn't guaranteed.",
      "The job must meet Waterloo's work term requirements; check with your co-op advisor before you accept.",
    ],
    source: SRC.aoj,
  },
];

export const COOP_FACTS: Array<{ label: string; value: string; detail: string; source: CoopSource }> = [
  {
    label: "Co-op fee",
    value: "$836 per term",
    detail: "2026/27 rate. Engineering students are charged 8 times, starting in 1A, through regular term fees.",
    source: SRC.fee,
  },
  {
    label: "Your stream",
    value: "Stream 8",
    detail: "SE's first work term is in May, right after 1B.",
    source: SRC.firstYear,
  },
  {
    label: "During the work term",
    value: "PD 19",
    detail: "Engineering students are automatically enrolled in PD 19 during their first work term; it runs online on LEARN.",
    source: SRC.pd,
  },
];

export const COOP_HELP: Array<{ title: string; detail: string; url: string }> = [
  {
    title: "CEE Hub",
    detail: "Co-op questions and interview problems: 519-888-4026, ceehub@uwaterloo.ca, or in person at the Tatham Centre.",
    url: SRC.conflicts.url,
  },
  {
    title: "Your co-op advisor",
    detail: "Each student has an assigned co-op advisor for job-search strategy and work-term questions.",
    url: "https://uwaterloo.ca/co-operative-education/contact-co-operative-education/your-co-op-advisors",
  },
  {
    title: "Career advisors",
    detail: "Résumé, cover letter and interview appointments plus drop-ins.",
    url: "https://uwaterloo.ca/career-development/appointments-drop-ins",
  },
  {
    title: "EngSoc résumé critiques",
    detail: "Upper-year students review your résumé.",
    url: SRC.resume.url,
  },
];

// Who to contact and where to go. Roles, not personal names, so entries don't
// go stale when staff change. Every entry links to the official page it came from.

export interface ContactEntry {
  title: string;
  detail: string;
  /** Short, copyable lines such as an email, phone number or room. */
  lines?: string[];
  url: string;
  linkLabel: string;
}

export interface ContactGroup {
  id: string;
  heading: string;
  intro: string;
  entries: ContactEntry[];
}

export const CONTACTS_LAST_VERIFIED = "2026-11-28";

export const URGENT_HELP: ContactEntry[] = [
  { title: "Emergency", detail: "Life-threatening situations.", lines: ["Call 911"], url: "https://uwaterloo.ca/students/health-and-well-being/after-hour-support", linkLabel: "Get help now" },
  { title: "Campus Special Constable Service", detail: "On-campus emergencies.", lines: ["519-888-4911"], url: "https://uwaterloo.ca/students/health-and-well-being/after-hour-support", linkLabel: "Get help now" },
  { title: "Here 24/7", detail: "Mental health and crisis support.", lines: ["1-844-437-3247"], url: "https://uwaterloo.ca/students/health-and-well-being/after-hour-support", linkLabel: "Get help now" },
  { title: "Good2Talk", detail: "Confidential support for students.", lines: ["1-866-925-5454", "Text GOOD2TALKON to 686868"], url: "https://uwaterloo.ca/students/health-and-well-being/after-hour-support", linkLabel: "Get help now" },
  { title: "Suicide Crisis Helpline", detail: "Call or text.", lines: ["9-8-8"], url: "https://uwaterloo.ca/students/health-and-well-being/after-hour-support", linkLabel: "Get help now" },
];

export const CONTACT_GROUPS: ContactGroup[] = [
  {
    id: "program",
    heading: "Your program",
    intro: "Enrolment, course loads, exams and anything SE-specific.",
    entries: [
      {
        title: "SE Undergraduate Office",
        detail: "Academic advising for SE. Email to book an appointment.",
        lines: ["se-office@uwaterloo.ca", "DC 2523A"],
        url: "https://uwaterloo.ca/software-engineering/undergraduate-students/academic-advising",
        linkLabel: "SE academic advising",
      },
      {
        title: "Class reps and class professor",
        detail: "Listed on the official Class of 2031 page.",
        url: "https://uwaterloo.ca/software-engineering/class-homepages",
        linkLabel: "SE class pages",
      },
      {
        title: "SE31 Discord",
        detail: "The cohort's chat.",
        url: "https://discord.gg/8SRwZpA8tU",
        linkLabel: "Join",
      },
      {
        title: "SE Student Society (SESoc)",
        detail: "SE-wide events across cohorts.",
        url: "https://se-soc.notion.site/",
        linkLabel: "SESoc",
      },
    ],
  },
  {
    id: "spaces",
    heading: "SE spaces",
    intro: "SE students only.",
    entries: [
      {
        title: "SE lab for 1st and 2nd years",
        detail: "Open 24 hours.",
        lines: ["DC 2577"],
        url: "https://uwaterloo.ca/software-engineering/undergraduate-students/student-life",
        linkLabel: "SE student life",
      },
      {
        title: "SE lounge",
        detail: "Fridge, microwave, tables.",
        lines: ["EIT 3146"],
        url: "https://uwaterloo.ca/software-engineering/undergraduate-students/student-life",
        linkLabel: "SE student life",
      },
    ],
  },
  {
    id: "absences",
    heading: "Missing a class, test or deadline",
    intro: "Declare it in the Student Absence Database, then tell your instructors.",
    entries: [
      {
        title: "Short self-declared absence",
        detail: "Up to 2 days, once per term. Not for labs, final exams or presentations.",
        lines: ["absence.uwaterloo.ca"],
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/declaring-absences",
        linkLabel: "Declaring absences",
      },
      {
        title: "Illness or injury",
        detail: "Upload a Verification of Condition form within 48 hours. Sick before a test? Tell your instructor before it starts; if you write it, the grade stands.",
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/declaring-absences",
        linkLabel: "Declaring absences",
      },
      {
        title: "Longer or ongoing situations",
        detail: "More than a week? Contact the SE office too.",
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/declaring-absences",
        linkLabel: "Declaring absences",
      },
    ],
  },
  {
    id: "wellbeing",
    heading: "Wellbeing and accessibility",
    intro: "Confidential, in person or virtual.",
    entries: [
      {
        title: "Engineering Counselling",
        detail: "Weekdays 8:30–4:30.",
        lines: ["E2 1772"],
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/engineering-counselling",
        linkLabel: "Engineering counselling",
      },
      {
        title: "Engineering Wellness Navigation",
        detail: "30 minutes to find the right support.",
        lines: ["E2 1772"],
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/engineering-counselling",
        linkLabel: "Book wellness navigation",
      },
      {
        title: "WUSA MATES",
        detail: "Peer support from trained students.",
        url: "https://wusa.ca/services/student-run-services/mates/",
        linkLabel: "MATES",
      },
      {
        title: "AccessAbility Services",
        detail: "Accommodations. Register early; activate each term.",
        lines: ["access@uwaterloo.ca", "Needles Hall North, room 1401"],
        url: "https://uwaterloo.ca/accessability-services/",
        linkLabel: "AccessAbility Services",
      },
    ],
  },
  {
    id: "co-op",
    heading: "Co-op",
    intro: "See the co-op page for the full timeline.",
    entries: [
      {
        title: "CEE Hub",
        detail: "Co-op and WaterlooWorks questions.",
        lines: ["519-888-4026", "ceehub@uwaterloo.ca", "Tatham Centre"],
        url: "https://uwaterloo.ca/co-operative-education/find-your-co-op-job/find-job-waterlooworks/interview/interview-conflicts",
        linkLabel: "Co-operative Education",
      },
    ],
  },
];

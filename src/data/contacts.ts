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
  { title: "Campus Special Constable Service", detail: "24/7 emergency services on campus.", lines: ["519-888-4911"], url: "https://uwaterloo.ca/students/health-and-well-being/after-hour-support", linkLabel: "Get help now" },
  { title: "Here 24/7", detail: "Addictions, mental health and crisis support in Waterloo Region.", lines: ["1-844-437-3247"], url: "https://uwaterloo.ca/students/health-and-well-being/after-hour-support", linkLabel: "Get help now" },
  { title: "Good2Talk", detail: "Free, confidential 24/7 support for Ontario post-secondary students.", lines: ["1-866-925-5454", "Text GOOD2TALKON to 686868"], url: "https://uwaterloo.ca/students/health-and-well-being/after-hour-support", linkLabel: "Get help now" },
  { title: "Suicide Crisis Helpline", detail: "Call or text, any time.", lines: ["9-8-8"], url: "https://uwaterloo.ca/students/health-and-well-being/after-hour-support", linkLabel: "Get help now" },
];

export const CONTACT_GROUPS: ContactGroup[] = [
  {
    id: "program",
    heading: "Your program",
    intro: "For anything about SE itself: enrolment, course loads, exams, petitions and the SE spaces.",
    entries: [
      {
        title: "SE Undergraduate Office",
        detail: "Academic advising for all SE students: enrolment problems, overloads, taking courses on co-op, supplemental exams, absence concerns and SE lab/lounge issues. Email to book an appointment.",
        lines: ["se-office@uwaterloo.ca", "DC 2523A"],
        url: "https://uwaterloo.ca/software-engineering/undergraduate-students/academic-advising",
        linkLabel: "SE academic advising",
      },
      {
        title: "Class reps and class professor",
        detail: "Your academic and EngSoc reps are listed on the official Class of 2031 page, along with class updates.",
        url: "https://uwaterloo.ca/software-engineering/class-homepages",
        linkLabel: "SE class pages",
      },
      {
        title: "SE Student Society (SESoc)",
        detail: "Represents SE students and runs inter-cohort events.",
        url: "https://se-soc.notion.site/",
        linkLabel: "SESoc",
      },
    ],
  },
  {
    id: "spaces",
    heading: "SE spaces",
    intro: "Rooms reserved for SE students.",
    entries: [
      {
        title: "SE lab for 1st and 2nd years",
        detail: "Open 24 hours, SE students only. Wi-Fi, power, screens and tables for group work.",
        lines: ["DC 2577"],
        url: "https://uwaterloo.ca/software-engineering/undergraduate-students/student-life",
        linkLabel: "SE student life",
      },
      {
        title: "SE lounge",
        detail: "Meeting booth, fridge, microwave and tables, for meals and hanging out.",
        lines: ["EIT 3146"],
        url: "https://uwaterloo.ca/software-engineering/undergraduate-students/student-life",
        linkLabel: "SE student life",
      },
    ],
  },
  {
    id: "absences",
    heading: "Missing a class, test or deadline",
    intro: "Declare absences in the Student Absence Database, then contact your instructors. Rules differ by situation.",
    entries: [
      {
        title: "Short self-declared absence",
        detail: "Up to 2 consecutive days, once per term. It can't be used for labs, final exams, scheduled presentations or peer-reviewed group work.",
        lines: ["absence.uwaterloo.ca"],
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/declaring-absences",
        linkLabel: "Declaring absences",
      },
      {
        title: "Illness or injury",
        detail: "Have a healthcare practitioner complete a Verification of Condition form and upload it within 48 hours of the missed work if you're able. If you're ill before a test, tell your instructor before it starts; writing it while ill normally means the grade stands.",
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/declaring-absences",
        linkLabel: "Declaring absences",
      },
      {
        title: "Longer or ongoing situations",
        detail: "If it may last more than a week, contact the SE office as well as your instructors. AccessAbility Services can help with accommodations.",
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/declaring-absences",
        linkLabel: "Declaring absences",
      },
    ],
  },
  {
    id: "wellbeing",
    heading: "Wellbeing and accessibility",
    intro: "Confidential support, in person or virtual.",
    entries: [
      {
        title: "Engineering Counselling",
        detail: "Confidential individual counselling for Engineering students, weekdays 8:30–4:30, in person or virtual.",
        lines: ["E2 1772"],
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/engineering-counselling",
        linkLabel: "Engineering counselling",
      },
      {
        title: "Engineering Wellness Navigation",
        detail: "30-minute appointments to work out which supports fit your situation.",
        lines: ["E2 1772"],
        url: "https://uwaterloo.ca/engineering/undergraduate-students/getting-support/engineering-counselling",
        linkLabel: "Book wellness navigation",
      },
      {
        title: "WUSA MATES",
        detail: "One-to-one peer support from trained students.",
        url: "https://wusa.ca/services/student-run-services/mates/",
        linkLabel: "MATES",
      },
      {
        title: "AccessAbility Services",
        detail: "Academic accommodations for disabilities and medical conditions. Register early in the term and activate accommodations each term.",
        lines: ["access@uwaterloo.ca", "Needles Hall North, room 1401"],
        url: "https://uwaterloo.ca/accessability-services/",
        linkLabel: "AccessAbility Services",
      },
    ],
  },
  {
    id: "co-op",
    heading: "Co-op",
    intro: "For your first job search; see the co-op page for the full timeline.",
    entries: [
      {
        title: "CEE Hub",
        detail: "Co-op questions, WaterlooWorks problems and urgent interview issues.",
        lines: ["519-888-4026", "ceehub@uwaterloo.ca", "Tatham Centre"],
        url: "https://uwaterloo.ca/co-operative-education/find-your-co-op-job/find-job-waterlooworks/interview/interview-conflicts",
        linkLabel: "Co-operative Education",
      },
    ],
  },
];

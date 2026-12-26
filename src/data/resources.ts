import type { Resource } from "./types";

export const QUICK_LAUNCH = [
  { resourceTitle: "LEARN", label: "LEARN", mark: "L" },
  { resourceTitle: "Waterloo email", label: "Email", mark: "@" },
  { resourceTitle: "Quest", label: "Quest", mark: "Q" },
  { resourceTitle: "Portal", label: "Portal", mark: "P" },
  { resourceTitle: "WaterlooWorks", label: "Waterloo Works", mark: "W" },
] as const;

export const RESOURCES: Resource[] = [
  {
    title: "Waterloo Ready Important Dates",
    description:
      "Official new-student timeline covering residence, OSAP, Engineering Ready Day, schedules, fees, Orientation and classes.",
    category: "University",
    url: "https://uwaterloo.ca/welcome-warriors/waterloo-ready/important-dates",
    official: true,
  },
  {
    title: "First Year Orientation",
    description:
      "Official Orientation dates, registration information and International Orientation information.",
    category: "Student life",
    url: "https://uwaterloo.ca/welcome-warriors/orientation/first-year-orientation",
    official: true,
  },
  {
    title: "Campus Housing: First-Year and Transfer Students",
    description:
      "Residence guarantee, deposit, placement and residence application information.",
    category: "University",
    url: "https://uwaterloo.ca/campus-housing/first-year-transfer",
    official: true,
  },
  {
    title: "Campus Housing Move-In Guide",
    description:
      "Move-in dates and arrival instructions for students living in residence.",
    category: "University",
    url: "https://uwaterloo.ca/campus-housing/movein-guide",
    official: true,
  },
  {
    title: "AccessAbility Services",
    description:
      "Academic accommodation support for students with known or suspected disabilities, conditions, illness, injury or trauma-related impacts.",
    category: "University",
    url: "https://uwaterloo.ca/accessability-services/",
    official: true,
  },
  {
    title: "Undergraduate Important Dates",
    description:
      "Official source for add/drop, fees, Reading Week, classes and examination dates.",
    category: "Academics",
    url: "https://uwaterloo.ca/important-dates/undergraduate",
    official: true,
  },
  {
    title: "Engineering First Year",
    description:
      "Engineering-specific first-year information, automatic course enrolment and academic advising.",
    category: "Academics",
    url: "https://uwaterloo.ca/engineering/undergraduate-students/first-year",
    official: true,
  },
  {
    title: "Engineering Course Selection, Enrolment and Electives",
    description:
      "Explains that incoming 1A Engineering students are automatically enrolled in their courses.",
    category: "Academics",
    url: "https://uwaterloo.ca/engineering/undergraduate-students/first-year/course-selection-enrolment-and-electives",
    official: true,
  },
  {
    title: "Software Engineering Official Site",
    description:
      "Official program information and future/current student resources.",
    category: "Academics",
    url: "https://uwaterloo.ca/software-engineering/",
    official: true,
  },
  {
    title: "Current Students Hub",
    description:
      "Central Waterloo page linking to Quest, Portal, LEARN, email, WatCard, Student IT Services and The Centre.",
    category: "University",
    url: "https://uwaterloo.ca/students/",
    official: true,
  },
  {
    title: "LEARN",
    description:
      "Waterloo's course management system (Brightspace/D2L) for course content, grades and assignment submissions.",
    category: "University",
    url: "https://learn.uwaterloo.ca/",
    official: true,
  },
  {
    title: "Quest",
    description:
      "Waterloo's student information system for course enrolment, grades, schedules and tuition.",
    category: "University",
    url: "https://quest.pecs.uwaterloo.ca/psp/SS/ACADEMIC/SA/?cmd=login&languageCd=ENG",
    official: true,
  },
  {
    title: "Portal",
    description:
      "Waterloo's student portal for quick access to email, LEARN, Quest and other campus systems.",
    category: "University",
    url: "https://portal.uwaterloo.ca/",
    official: true,
  },
  {
    title: "Waterloo email",
    description:
      "Your Waterloo Outlook inbox for course messages, announcements and university email.",
    category: "University",
    url: "https://outlook.office365.com/mail/",
    official: true,
  },
  {
    title: "Waterloo Engineering Society (EngSoc)",
    description:
      "Engineering student society resources, events, representation and student spaces.",
    category: "Community",
    url: "https://www.engsoc.uwaterloo.ca/",
    official: false,
  },
  {
    title: "Waterloo Undergraduate Student Association (WUSA)",
    description:
      "Undergraduate student association services, support and representation.",
    category: "Community",
    url: "https://wusa.ca/",
    official: false,
  },
  {
    title: "WUSA Clubs",
    description:
      "Club directory for students looking for communities and activities.",
    category: "Community",
    url: "https://wusa.ca/clubs/",
    official: false,
  },
  {
    title: "Health and Well-Being",
    description:
      "Official student page for Campus Wellness, Health Services and Counselling Services access.",
    category: "University",
    url: "https://uwaterloo.ca/students/health-and-well-being",
    official: true,
  },
  {
    title: "Software Engineering News",
    description: "Official news page for the Software Engineering program.",
    category: "Academics",
    url: "https://uwaterloo.ca/software-engineering/news",
    official: true,
  },
  {
    title: "Degree Planning and Enhancement",
    description:
      "Official page for Software Engineering degree specializations and other options.",
    category: "Academics",
    url: "https://uwaterloo.ca/software-engineering/undergraduate-students/degree-planning-and-enhancement",
    official: true,
  },
  {
    title: "UWFlow",
    description:
      "Student-run course and professor review platform. Search courses, read reviews and plan your schedule.",
    category: "Academics",
    url: "https://uwflow.com/",
    official: false,
  },
  {
    title: "Undergraduate Studies Academic Calendar",
    description:
      "Official calendar of degree requirements, program regulations and course descriptions.",
    category: "Academics",
    url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog",
    official: true,
  },
  {
    title: "Student Design Team Directory",
    description:
      "Directory of all Waterloo Engineering student design teams (robotics, solar car, rockets, and more) with links to each team's site.",
    category: "Community",
    url: "https://uwaterloo.ca/sedra-student-design-centre/directory-teams",
    official: true,
  },
  {
    title: "SE31 Discord Server",
    description:
      "The SE31 cohort Discord.",
    category: "Community",
    url: "https://discord.gg/8SRwZpA8tU",
    official: false,
  },
  {
    title: "GitHub Student Developer Pack",
    description:
      "Free access to developer tools, cloud credits and services for students with a verified school email.",
    category: "Developer tools",
    url: "https://education.github.com/pack",
    official: false,
  },
  {
    title: "JetBrains Free Educational Licenses",
    description:
      "Free access to all JetBrains IDEs (IntelliJ IDEA, PyCharm, CLion, WebStorm and more) for students with a verified school email.",
    category: "Developer tools",
    url: "https://www.jetbrains.com/community/education/#students",
    official: false,
  },
  {
    title: "Microsoft Azure for Students",
    description:
      "Free cloud credits and developer tools for students with a verified school email, no credit card required.",
    category: "Developer tools",
    url: "https://azure.microsoft.com/en-us/free/students/",
    official: false,
  },
  {
    title: "Figma Education",
    description:
      "Free access to Figma's professional plan for students, useful for UI/UX design work.",
    category: "Developer tools",
    url: "https://www.figma.com/education/",
    official: false,
  },
  {
    title: "Overleaf",
    description:
      "Online collaborative LaTeX editor, commonly used for reports and writeups in engineering courses.",
    category: "Developer tools",
    url: "https://www.overleaf.com/",
    official: false,
  },
  {
    title: "r/uwaterloo",
    description:
      "Unofficial student community on Reddit for questions, discussion and campus life.",
    category: "Community",
    url: "https://www.reddit.com/r/uwaterloo/",
    official: false,
  },
  {
    title: "International Student Resources",
    description:
      "Official support and resources for international students, including study permits, health insurance and settling in.",
    category: "Student life",
    url: "https://uwaterloo.ca/international-experience/international-student-resources",
    official: true,
  },
  {
    title: "IST Help",
    description:
      "Official IT helpdesk for account activation, password resets and technology support.",
    category: "University",
    url: "https://uwaterloo.ca/information-systems-technology/help",
    official: true,
  },
  {
    title: "WaterlooWorks",
    description:
      "Official co-op portal for job postings, applications, interviews and work term coordination.",
    category: "University",
    url: "https://waterlooworks.uwaterloo.ca/waterloo.htm?action=login",
    official: true,
  },
  {
    title: "Co-op Résumé Guide (Sahil & Daniel)",
    description: "Student-written guide to co-op résumés.",
    category: "Co-op",
    url: "https://docs.google.com/document/d/1Qh0Jp70ce2ParzsWV4TizEAvGyTrDO5WfkacxrHjTFs/edit?usp=sharing",
    official: false,
  },
  {
    title: "Co-op Process Guide (Sahil & Daniel)",
    description: "Student-written walkthrough of the co-op process.",
    category: "Co-op",
    url: "https://docs.google.com/document/d/12qFdJfc2ve2jIFIFHqtIzx0qkN6I5H43kfLo0OQ1X_A/edit?tab=t.0",
    official: false,
  },
  {
    title: "WatIAM",
    description:
      "Official identity and account management portal for activating your Waterloo account and managing passwords.",
    category: "University",
    url: "https://uwaterloo.ca/watiam/",
    official: true,
  },
  {
    title: "Waterloo Library",
    description:
      "Official library website for research help, study spaces, book loans and course reserves.",
    category: "University",
    url: "https://www.lib.uwaterloo.ca/",
    official: true,
  },
];

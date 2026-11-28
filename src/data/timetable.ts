export type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
export type CourseComponent = "LEC" | "TUT" | "LAB" | "SEM" | "TST" | "ELEC";
export type SectionGroupKey = "labStream" | "cs138Tut" | "math119Tut" | "ece192Tut";

export interface SectionOption {
  value: string;
  label: string;
  room: string;
  meeting: string;
}

export interface SectionGroup {
  key: SectionGroupKey;
  queryParam: string;
  course: string;
  type: CourseComponent | "STREAM";
  /** "time" choices change the weekly layout; "room" choices only fill in a room. */
  impact: "time" | "room";
  /**
   * When true, this group's meetings stay hidden until a section is chosen and a
   * placeholder block stands in for them, because the options overlap in time.
   */
  requiresSelection?: boolean;
  defaultLabel: string;
  help: string;
  options: readonly SectionOption[];
}

interface WeeklyMeeting {
  id: string;
  course: string;
  type: CourseComponent;
  section?: string;
  days: readonly Weekday[];
  start: string;
  end: string;
  location: string;
  color: string;
  /** Short qualifier, e.g. "every other week". */
  note?: string;
  sectionGroup?: SectionGroupKey;
  sectionValue?: string;
  /** Stands in for a requiresSelection group until a section is chosen. */
  placeholderFor?: SectionGroupKey;
}

export interface TimetableEntry extends Omit<WeeklyMeeting, "days"> {
  day: Weekday;
}

export interface SpecialMeeting {
  id: string;
  course: string;
  type: CourseComponent;
  section: string;
  date: string;
  start: string;
  end: string;
  location: string;
  note: string;
  color: string;
  sectionGroup?: SectionGroupKey;
  sectionValue?: string;
}

export const TIMETABLE_META = {
  term: "Winter 2027",
  status: "Official schedule data",
  audience: "SE31 1B · pick your lab stream to see your exact week",
  lastChecked: "2026-11-28",
  sourceLabel: "View Waterloo's class listings",
  sourceUrl: "https://classes.uwaterloo.ca/under.html",
  personalSourceLabel: "Open your schedule in Quest",
  personalSourceUrl:
    "https://quest.pecs.uwaterloo.ca/psp/SS/ACADEMIC/SA/?cmd=login&languageCd=ENG",
  notice:
    "Based on Waterloo's published Winter 2027 schedule and Quest rows shared by the cohort. Some tutorial rooms aren't known yet; your own Quest schedule remains authoritative.",
  cohortNote:
    "The cohort is split into three lab streams. Tuesday–Thursday afternoons depend on yours, so they show as one block until you pick a stream under “My sections”.",
  electiveNote:
    "Your elective isn't shown. Most SE31 electives sit in the Monday/Wednesday 10:30–12:20 gap; check Quest for yours.",
  roomNote:
    "These tutorials happen at the same time for everyone; choosing a section only fills in its room. Rooms marked “check Quest” haven't been shared yet.",
  datedNote:
    "Tests, extra lectures, biweekly labs and occasional tutorials. Lab dates appear once you pick a lab stream.",
} as const;

const COURSE_COLORS = {
  cs138: "border-[#48301f] bg-[#83ced5] text-[#48301f]",
  ece124: "border-[#48301f] bg-[#f8cb10] text-[#48301f]",
  ece140: "border-[#48301f] bg-[#f4ad4b] text-[#48301f]",
  ece192: "border-[#48301f] bg-[#d8efee] text-[#48301f]",
  math119: "border-[#48301f] bg-[#6dacb1] text-[#48301f]",
  se102: "border-[#fefdfa] bg-[#48301f] text-[#fefdfa]",
  open: "border-[#356f72] bg-[#eaf7f6] text-[#48301f]",
} as const;

const ROOM_UNKNOWN = "Room not shared yet — check Quest";

export const SECTION_GROUPS: readonly SectionGroup[] = [
  {
    key: "labStream",
    queryParam: "lab-stream",
    course: "ECE 124 / ECE 140",
    type: "STREAM",
    impact: "time",
    requiresSelection: true,
    defaultLabel: "Not sure — show the afternoons as one block",
    help: "Your ECE 124 and ECE 140 lab sections share a number (204, 205 or 206), and it decides your ECE 140 tutorial day too.",
    options: [
      { value: "204", label: "Stream 204", room: "E2 labs", meeting: "TUT Tue · ECE 140 lab Wed · ECE 124 lab Thu" },
      { value: "205", label: "Stream 205", room: "E2 labs", meeting: "ECE 124 lab Tue · TUT Wed · ECE 140 lab Thu" },
      { value: "206", label: "Stream 206", room: "E2 labs", meeting: "ECE 140 lab Tue · ECE 124 lab Wed · TUT Thu" },
    ],
  },
  {
    key: "cs138Tut",
    queryParam: "cs138-tut",
    course: "CS 138",
    type: "TUT",
    impact: "time",
    defaultLabel: "Not sure — show both tutorials",
    help: "Each student attends one Friday tutorial.",
    options: [
      { value: "101", label: "101 · 11:30", room: "MC 2038 (Jan–Feb), RCH 305 (Mar–Apr)", meeting: "Friday 11:30 AM–12:20 PM" },
      { value: "102", label: "102 · 12:30", room: ROOM_UNKNOWN, meeting: "Friday 12:30–1:20 PM" },
    ],
  },
  {
    key: "math119Tut",
    queryParam: "m119-tut",
    course: "MATH 119",
    type: "TUT",
    impact: "room",
    defaultLabel: "Choose section for room",
    help: "",
    options: [
      { value: "104", label: "104", room: "MC 4060", meeting: "Friday 2:30–4:20 PM" },
      { value: "105", label: "105", room: ROOM_UNKNOWN, meeting: "Friday 2:30–4:20 PM" },
      { value: "106", label: "106", room: ROOM_UNKNOWN, meeting: "Friday 2:30–4:20 PM" },
    ],
  },
  {
    key: "ece192Tut",
    queryParam: "ece192-tut",
    course: "ECE 192",
    type: "TUT",
    impact: "room",
    defaultLabel: "Choose section for room",
    help: "",
    options: [
      { value: "104", label: "104", room: ROOM_UNKNOWN, meeting: "Five Fridays, 10:30–11:20 AM" },
      { value: "105", label: "105", room: ROOM_UNKNOWN, meeting: "Five Fridays, 10:30–11:20 AM" },
      { value: "106", label: "106", room: "STC 0040", meeting: "Five Fridays, 10:30–11:20 AM" },
    ],
  },
] as const;

const LAB_STREAMS = [
  { stream: "204", tutDay: "Tuesday", ece140LabDay: "Wednesday", ece124LabDay: "Thursday" },
  { stream: "205", tutDay: "Wednesday", ece140LabDay: "Thursday", ece124LabDay: "Tuesday" },
  { stream: "206", tutDay: "Thursday", ece140LabDay: "Tuesday", ece124LabDay: "Wednesday" },
] as const;

const WEEKLY_MEETINGS: readonly WeeklyMeeting[] = [
  // Whole-cohort meetings.
  { id: "ece124-lec-002", course: "ECE 124", type: "LEC", section: "002", days: ["Monday", "Wednesday", "Friday"], start: "08:30", end: "09:20", location: "STC 0040", color: COURSE_COLORS.ece124 },
  { id: "math119-lec-002", course: "MATH 119", type: "LEC", section: "002", days: ["Monday", "Wednesday", "Friday"], start: "09:30", end: "10:20", location: "STC 0040", color: COURSE_COLORS.math119 },
  { id: "elective-slot", course: "Elective", type: "ELEC", days: ["Monday", "Wednesday"], start: "10:30", end: "12:20", location: "Most SE electives — check Quest", color: `${COURSE_COLORS.open} border-dashed` },
  { id: "ece192-lec-002", course: "ECE 192", type: "LEC", section: "002", days: ["Monday", "Friday"], start: "13:30", end: "14:20", location: "STC 0060", note: "most weeks", color: COURSE_COLORS.ece192 },
  { id: "se102-sem-001", course: "SE 102", type: "SEM", section: "001", days: ["Monday"], start: "14:30", end: "15:20", location: "STC 0060", color: COURSE_COLORS.se102 },
  { id: "ece140-lec-002", course: "ECE 140", type: "LEC", section: "002", days: ["Tuesday", "Thursday"], start: "08:30", end: "09:50", location: "STC 0040", color: COURSE_COLORS.ece140 },
  { id: "cs138-lec-001", course: "CS 138", type: "LEC", section: "001", days: ["Tuesday", "Thursday"], start: "10:00", end: "11:20", location: "MC 1085", color: COURSE_COLORS.cs138 },
  { id: "ece124-tut-104", course: "ECE 124", type: "TUT", section: "104", days: ["Tuesday"], start: "11:30", end: "12:20", location: "STC 0040", color: COURSE_COLORS.ece124 },
  { id: "math119-tut", course: "MATH 119", type: "TUT", days: ["Friday"], start: "14:30", end: "16:20", location: "Room varies — choose your section", color: COURSE_COLORS.math119, sectionGroup: "math119Tut" },

  // CS 138 tutorial: one of two Friday times.
  { id: "cs138-tut-101", course: "CS 138", type: "TUT", section: "101", days: ["Friday"], start: "11:30", end: "12:20", location: "MC 2038 (Jan–Feb), RCH 305 (Mar–Apr)", color: COURSE_COLORS.cs138, sectionGroup: "cs138Tut", sectionValue: "101" },
  { id: "cs138-tut-102", course: "CS 138", type: "TUT", section: "102", days: ["Friday"], start: "12:30", end: "13:20", location: ROOM_UNKNOWN, color: COURSE_COLORS.cs138, sectionGroup: "cs138Tut", sectionValue: "102" },

  // Lab-stream afternoons: a placeholder until a stream is chosen, then the stream's own blocks.
  { id: "lab-stream-placeholder", course: "ECE labs / ECE 140 TUT", type: "LAB", days: ["Tuesday", "Wednesday", "Thursday"], start: "13:30", end: "16:20", location: "Depends on your lab stream", color: `${COURSE_COLORS.open} border-dashed`, placeholderFor: "labStream" },
  ...LAB_STREAMS.flatMap(({ stream, tutDay, ece140LabDay, ece124LabDay }): WeeklyMeeting[] => [
    { id: `ece140-tut-${stream}`, course: "ECE 140", type: "TUT", section: `1${stream.slice(1)}`, days: [tutDay], start: "14:30", end: "16:20", location: stream === "206" ? "RCH 204" : ROOM_UNKNOWN, note: "quiz (CDT) slot", color: COURSE_COLORS.ece140, sectionGroup: "labStream", sectionValue: stream },
    { id: `ece140-lab-${stream}`, course: "ECE 140", type: "LAB", section: stream, days: [ece140LabDay], start: "13:30", end: "16:20", location: "E2 3344", note: "every other week", color: COURSE_COLORS.ece140, sectionGroup: "labStream", sectionValue: stream },
    { id: `ece124-lab-${stream}`, course: "ECE 124", type: "LAB", section: stream, days: [ece124LabDay], start: "13:30", end: "16:20", location: "E2 2364", note: "every other week", color: COURSE_COLORS.ece124, sectionGroup: "labStream", sectionValue: stream },
  ]),
];

const DAY_ORDER: readonly Weekday[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const timeToMinutes = (time: string) => {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
};

export const TIMETABLE: TimetableEntry[] = WEEKLY_MEETINGS
  .flatMap(({ days, ...meeting }) =>
    days.map((day) => ({
      ...meeting,
      id: `${meeting.id}-${day.toLowerCase()}`,
      day,
    })),
  )
  .toSorted(
    (a, b) =>
      DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day) ||
      timeToMinutes(a.start) - timeToMinutes(b.start) ||
      a.course.localeCompare(b.course) ||
      a.type.localeCompare(b.type),
  );

// Biweekly lab dates per stream, from the published Winter 2027 schedule.
const LAB_DATES: Record<"ece124" | "ece140", Record<string, readonly string[]>> = {
  ece124: {
    "204": ["2027-01-14", "2027-01-28", "2027-02-11", "2027-03-11", "2027-03-25"],
    "205": ["2027-01-12", "2027-01-26", "2027-02-09", "2027-03-09", "2027-03-23"],
    "206": ["2027-01-13", "2027-01-27", "2027-02-10", "2027-03-10", "2027-03-24"],
  },
  ece140: {
    "204": ["2027-01-20", "2027-02-03", "2027-03-03", "2027-03-17", "2027-03-31"],
    "205": ["2027-01-21", "2027-02-04", "2027-03-04", "2027-03-18", "2027-04-01"],
    "206": ["2027-01-19", "2027-02-02", "2027-03-02", "2027-03-16", "2027-03-30"],
  },
};

const ECE192_TUT_DATES = ["2027-01-22", "2027-02-05", "2027-03-12", "2027-03-19", "2027-04-02"];

const labMeetings: SpecialMeeting[] = (["ece124", "ece140"] as const).flatMap((course) =>
  Object.entries(LAB_DATES[course]).flatMap(([stream, dates]) =>
    dates.map((date, index) => ({
      id: `${course}-lab-${stream}-${date}`,
      course: course === "ece124" ? "ECE 124" : "ECE 140",
      type: "LAB" as const,
      section: stream,
      date,
      start: "13:30",
      end: "16:20",
      location: course === "ece124" ? "E2 2364" : "E2 3344",
      note: `Lab session ${index + 1} of 5`,
      color: COURSE_COLORS[course],
      sectionGroup: "labStream" as const,
      sectionValue: stream,
    })),
  ),
);

const oneOffMeetings: SpecialMeeting[] = [
  { id: "cs138-extra-2027-01-18", course: "CS 138", type: "LEC", section: "001", date: "2027-01-18", start: "15:30", end: "16:20", location: "MC 2066", note: "Additional dated LEC", color: COURSE_COLORS.cs138 },
  { id: "ece140-extra-2027-01-21", course: "ECE 140", type: "LEC", section: "002", date: "2027-01-21", start: "11:30", end: "12:20", location: "STC 0040", note: "Additional dated LEC", color: COURSE_COLORS.ece140 },
  { id: "math119-extra-2027-01-25", course: "MATH 119", type: "LEC", section: "002", date: "2027-01-25", start: "15:30", end: "16:20", location: "STC 0060", note: "Additional dated LEC", color: COURSE_COLORS.math119 },
  { id: "ece124-extra-2027-01-28", course: "ECE 124", type: "LEC", section: "002", date: "2027-01-28", start: "11:30", end: "12:20", location: "STC 0040", note: "Additional dated LEC", color: COURSE_COLORS.ece124 },
  { id: "cs138-extra-2027-02-01", course: "CS 138", type: "LEC", section: "001", date: "2027-02-01", start: "15:30", end: "16:20", location: "MC 2066", note: "Additional dated LEC", color: COURSE_COLORS.cs138 },
  { id: "ece124-extra-2027-02-04", course: "ECE 124", type: "LEC", section: "002", date: "2027-02-04", start: "11:30", end: "12:20", location: "STC 0040", note: "Additional dated LEC", color: COURSE_COLORS.ece124 },
  { id: "math119-test-2027-02-22", course: "MATH 119", type: "TST", section: "201", date: "2027-02-22", start: "14:30", end: "16:20", location: "TBA", note: "Common midterm", color: COURSE_COLORS.math119 },
  { id: "ece140-test-2027-02-23", course: "ECE 140", type: "LEC", section: "002", date: "2027-02-23", start: "12:30", end: "14:20", location: "TBA", note: "2-hour block, most likely the midterm", color: COURSE_COLORS.ece140 },
  { id: "cs138-test-2027-02-25", course: "CS 138", type: "TST", section: "201", date: "2027-02-25", start: "10:30", end: "12:20", location: "TBA", note: "Midterm", color: COURSE_COLORS.cs138 },
  { id: "ece124-test-2027-02-26", course: "ECE 124", type: "LEC", section: "002", date: "2027-02-26", start: "12:30", end: "14:20", location: "TBA", note: "2-hour block, most likely the midterm", color: COURSE_COLORS.ece124 },
  { id: "ece140-extra-2027-03-04", course: "ECE 140", type: "LEC", section: "002", date: "2027-03-04", start: "11:30", end: "12:20", location: "STC 0040", note: "Additional dated LEC", color: COURSE_COLORS.ece140 },
  { id: "math119-extra-2027-03-08", course: "MATH 119", type: "LEC", section: "002", date: "2027-03-08", start: "15:30", end: "16:20", location: "STC 0060", note: "Additional dated LEC", color: COURSE_COLORS.math119 },
  { id: "ece140-extra-2027-03-11", course: "ECE 140", type: "LEC", section: "002", date: "2027-03-11", start: "11:30", end: "12:20", location: "STC 0040", note: "Additional dated LEC", color: COURSE_COLORS.ece140 },
  { id: "cs138-extra-2027-03-15", course: "CS 138", type: "LEC", section: "001", date: "2027-03-15", start: "15:30", end: "16:20", location: "MC 2066", note: "Additional dated LEC", color: COURSE_COLORS.cs138 },
  { id: "ece124-extra-2027-03-18", course: "ECE 124", type: "LEC", section: "002", date: "2027-03-18", start: "11:30", end: "12:20", location: "STC 0040", note: "Additional dated LEC", color: COURSE_COLORS.ece124 },
  { id: "math119-extra-2027-03-29", course: "MATH 119", type: "LEC", section: "002", date: "2027-03-29", start: "15:30", end: "16:20", location: "STC 0060", note: "Additional dated LEC", color: COURSE_COLORS.math119 },
  ...ECE192_TUT_DATES.map((date) => ({
    id: `ece192-tut-${date}`,
    course: "ECE 192",
    type: "TUT" as const,
    section: "",
    date,
    start: "10:30",
    end: "11:20",
    location: "Room varies — choose your section",
    note: "Tutorial",
    color: COURSE_COLORS.ece192,
    sectionGroup: "ece192Tut" as const,
  })),
];

export const SPECIAL_MEETINGS: readonly SpecialMeeting[] = [...oneOffMeetings, ...labMeetings].toSorted(
  (a, b) => a.date.localeCompare(b.date) || timeToMinutes(a.start) - timeToMinutes(b.start) || a.course.localeCompare(b.course),
);

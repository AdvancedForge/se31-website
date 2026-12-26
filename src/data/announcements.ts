export interface Announcement {
  title: string;
  date: string;
  content: string;
}

// Announcements are only published when there is a real, dated cohort update.
export const ANNOUNCEMENTS: Announcement[] = [
  {
    title: "Ready for 1B",
    date: "2026-11-28",
    content:
      "New on the site: 1B course guides, the Winter 2027 timetable (pick your lab stream), a co-op search guide, and a calendar feed for every deadline.\n\nSome tutorial rooms are still missing from the timetable. If yours says “check Quest”, share your room on Discord or open a pull request.",
  },
];

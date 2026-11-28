import assert from "node:assert/strict";
import test from "node:test";

import { SECTION_GROUPS, SPECIAL_MEETINGS, TIMETABLE, TIMETABLE_META } from "../src/data/timetable.ts";

const STREAMS = ["204", "205", "206"] as const;
const CS138_TUTS = ["101", "102"] as const;

function minutes(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

/** The weekly grid a student sees after choosing every time-changing section. */
function resolveWeek(stream: string, cs138Tut: string) {
  const chosen: Record<string, string> = { labStream: stream, cs138Tut };
  return TIMETABLE.filter((event) => {
    if (event.placeholderFor) return false;
    if (!event.sectionGroup || !event.sectionValue) return true;
    return chosen[event.sectionGroup] === event.sectionValue;
  });
}

const weekdayOf = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-CA", { weekday: "long", timeZone: "UTC" });

test("timetable metadata describes Winter 2027 and points back to Waterloo and Quest", () => {
  assert.equal(TIMETABLE_META.term, "Winter 2027");
  assert.doesNotThrow(() => new URL(TIMETABLE_META.sourceUrl));
  assert.doesNotThrow(() => new URL(TIMETABLE_META.personalSourceUrl));
});

test("every lab stream and CS 138 tutorial combination has a clash-free week", () => {
  for (const stream of STREAMS) {
    for (const tut of CS138_TUTS) {
      const byDay = Map.groupBy(resolveWeek(stream, tut), (event) => event.day);
      for (const events of byDay.values()) {
        const sorted = events.toSorted((a, b) => minutes(a.start) - minutes(b.start));
        for (let index = 1; index < sorted.length; index += 1) {
          assert.ok(
            minutes(sorted[index - 1].end) <= minutes(sorted[index].start),
            `stream ${stream} / TUT ${tut} overlaps ${sorted[index - 1].id} and ${sorted[index].id}`,
          );
        }
      }
    }
  }
});

test("each lab stream fills exactly one block on each of Tue, Wed and Thu afternoons", () => {
  for (const stream of STREAMS) {
    const streamEvents = TIMETABLE.filter((event) => event.sectionGroup === "labStream" && event.sectionValue === stream);
    assert.deepEqual(streamEvents.map((event) => event.day).toSorted(), ["Thursday", "Tuesday", "Wednesday"]);
    assert.deepEqual(
      streamEvents.map((event) => `${event.course} ${event.type}`).toSorted(),
      ["ECE 124 LAB", "ECE 140 LAB", "ECE 140 TUT"],
    );
  }
  const placeholders = TIMETABLE.filter((event) => event.placeholderFor === "labStream");
  assert.deepEqual(placeholders.map((event) => event.day), ["Tuesday", "Wednesday", "Thursday"]);
});

test("lab dates fall on the stream's lab weekday, five per course", () => {
  for (const stream of STREAMS) {
    for (const course of ["ECE 124", "ECE 140"]) {
      const weekly = TIMETABLE.find(
        (event) => event.course === course && event.type === "LAB" && event.sectionValue === stream,
      );
      assert.ok(weekly);
      const dated = SPECIAL_MEETINGS.filter(
        (meeting) => meeting.course === course && meeting.type === "LAB" && meeting.sectionValue === stream,
      );
      assert.equal(dated.length, 5, `${course} stream ${stream}`);
      for (const meeting of dated) assert.equal(weekdayOf(meeting.date), weekly.day, meeting.id);
    }
  }
});

test("time-changing groups are the lab stream and CS 138 tutorial; room groups keep one time", () => {
  assert.deepEqual(
    SECTION_GROUPS.filter((group) => group.impact === "time").map((group) => group.key),
    ["labStream", "cs138Tut"],
  );
  for (const group of SECTION_GROUPS.filter((candidate) => candidate.impact === "room")) {
    assert.equal(new Set(group.options.map((option) => option.meeting)).size, 1, group.key);
    assert.equal(new Set(group.options.map((option) => option.value)).size, group.options.length);
  }
});

test("dated meetings are unique, chronological, and tests stay out of the weekly grid", () => {
  assert.equal(new Set(SPECIAL_MEETINGS.map((meeting) => meeting.id)).size, SPECIAL_MEETINGS.length);
  assert.deepEqual(
    SPECIAL_MEETINGS.map((meeting) => meeting.date),
    SPECIAL_MEETINGS.map((meeting) => meeting.date).toSorted(),
  );
  assert.equal(TIMETABLE.some((event) => event.type === "TST"), false);
  const midtermWeek = SPECIAL_MEETINGS.filter((meeting) => /midterm/i.test(meeting.note)).map((meeting) => meeting.date);
  assert.deepEqual(midtermWeek, ["2027-02-22", "2027-02-23", "2027-02-25", "2027-02-26"]);
});

test("the exported agenda is chronological within each day", () => {
  for (const day of ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]) {
    const starts = TIMETABLE.filter((event) => event.day === day).map((event) => minutes(event.start));
    assert.deepEqual(starts, starts.toSorted((a, b) => a - b));
  }
});

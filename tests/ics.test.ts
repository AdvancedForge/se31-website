import assert from "node:assert/strict";
import test from "node:test";

import { DEADLINES } from "../src/data/deadlines.ts";
import type { Deadline } from "../src/data/types.ts";
import { buildDeadlinesCalendar, escapeText, foldLine } from "../src/utils/ics.ts";

const OPTIONS = { name: "Test", description: "Test feed", uidDomain: "test", now: new Date("2026-11-28T12:00:00Z") };

function deadline(overrides: Partial<Deadline>): Deadline {
  return {
    id: "d",
    title: "Title",
    category: "academic",
    startDate: "2027-01-11",
    deadlineType: "event",
    appliesTo: "All",
    description: "Desc",
    sourceLabel: "Source",
    sourceUrl: "https://uwaterloo.ca/",
    verified: true,
    lastVerified: "2026-11-28",
    priority: "normal",
    ...overrides,
  };
}

const unfold = (ics: string) => ics.replace(/\r\n /g, "");

test("text values escape iCalendar special characters", () => {
  assert.equal(escapeText("a,b;c\\d\ne"), "a\\,b\\;c\\\\d\\ne");
});

test("long lines fold at 75 octets without splitting characters", () => {
  const line = `DESCRIPTION:${"é".repeat(80)}`;
  const folded = foldLine(line);
  for (const part of folded.split("\r\n")) assert.ok(new TextEncoder().encode(part).length <= 75);
  assert.equal(folded.replace(/\r\n /g, ""), line);
});

test("all-day events use an exclusive end date", () => {
  const ics = unfold(buildDeadlinesCalendar([deadline({ startDate: "2027-02-13", endDate: "2027-02-21" })], OPTIONS));
  assert.match(ics, /DTSTART;VALUE=DATE:20270213\r\n/);
  assert.match(ics, /DTEND;VALUE=DATE:20270222\r\n/);
});

test("timed actions are a zero-length UTC moment", () => {
  const ics = unfold(buildDeadlinesCalendar(
    [deadline({ startDate: "2027-01-19T09:00:00-05:00", deadlineType: "action", title: "Apply" })],
    OPTIONS,
  ));
  assert.match(ics, /DTSTART:20270119T140000Z\r\nDURATION:PT0S\r\n/);
  assert.match(ics, /SUMMARY:Apply\r\n/);
});

test("the real deadline feed has one event per deadline with stable UIDs", () => {
  const ics = buildDeadlinesCalendar(DEADLINES, OPTIONS);
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n") && ics.endsWith("END:VCALENDAR\r\n"));
  assert.equal(ics.match(/BEGIN:VEVENT/g)?.length, DEADLINES.length);
  for (const item of DEADLINES) assert.ok(unfold(ics).includes(`UID:${item.id}@test`), item.id);
});

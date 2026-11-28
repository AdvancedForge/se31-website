import type { Deadline } from "../data/types";

/*
 * Minimal RFC 5545 (iCalendar) writer for the deadlines feed. Students subscribe
 * to the published .ics once and their calendar app picks up changes on its own
 * refresh schedule, so the feed only needs to be correct at build time.
 */

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/** Escape TEXT values: backslash, semicolon, comma and newlines. */
export function escapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** Fold content lines longer than 75 octets, continuing with a single space. */
export function foldLine(line: string): string {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) return line;

  const parts: string[] = [];
  let current = "";
  let currentBytes = 0;
  for (const char of line) {
    const charBytes = encoder.encode(char).length;
    // Continuation lines start with a space, which counts toward the 75 octets.
    const limit = parts.length === 0 ? 75 : 74;
    if (currentBytes + charBytes > limit) {
      parts.push(current);
      current = "";
      currentBytes = 0;
    }
    current += char;
    currentBytes += charBytes;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

const compactDate = (isoDate: string) => isoDate.replaceAll("-", "");

function nextDay(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + 1)).toISOString().slice(0, 10);
}

function utcStamp(timestamp: number): string {
  return new Date(timestamp).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function timingLines(deadline: Deadline): string[] {
  if (DATE_ONLY.test(deadline.startDate)) {
    // All-day events: DTEND is exclusive, so a single day ends the next day.
    const last = deadline.endDate && DATE_ONLY.test(deadline.endDate) ? deadline.endDate : deadline.startDate;
    return [`DTSTART;VALUE=DATE:${compactDate(deadline.startDate)}`, `DTEND;VALUE=DATE:${compactDate(nextDay(last))}`];
  }

  const start = Date.parse(deadline.startDate);
  if (deadline.endDate && !DATE_ONLY.test(deadline.endDate)) {
    return [`DTSTART:${utcStamp(start)}`, `DTEND:${utcStamp(Date.parse(deadline.endDate))}`];
  }
  // A timed deadline is a moment, not a meeting.
  return [`DTSTART:${utcStamp(start)}`, "DURATION:PT0S"];
}

export interface CalendarOptions {
  name: string;
  description: string;
  uidDomain: string;
  /** Build timestamp; injected so output is testable. */
  now: Date;
}

export function buildDeadlinesCalendar(deadlines: readonly Deadline[], options: CalendarOptions): string {
  const stamp = utcStamp(options.now.getTime());
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SE31 Nest//Deadlines//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(options.name)}`,
    `X-WR-CALDESC:${escapeText(options.description)}`,
    "X-WR-TIMEZONE:America/Toronto",
    "REFRESH-INTERVAL;VALUE=DURATION:P1D",
    "X-PUBLISHED-TTL:P1D",
  ];

  for (const deadline of deadlines) {
    const description = [
      deadline.description,
      `Applies to: ${deadline.appliesTo}`,
      `Source: ${deadline.sourceLabel} (${deadline.sourceUrl})`,
      "Unofficial student-run calendar. Always confirm with the official source.",
    ].join("\n");

    lines.push(
      "BEGIN:VEVENT",
      `UID:${deadline.id}@${options.uidDomain}`,
      `DTSTAMP:${stamp}`,
      ...timingLines(deadline),
      `SUMMARY:${escapeText(deadline.title)}`,
      `DESCRIPTION:${escapeText(description)}`,
      `URL:${deadline.sourceUrl}`,
      `CATEGORIES:${escapeText(deadline.category)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    );
  }

  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}

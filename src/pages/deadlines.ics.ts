import type { APIRoute } from "astro";
import { DEADLINES } from "../data/deadlines";
import { buildDeadlinesCalendar } from "../utils/ics";

// Built once into dist/deadlines.ics; calendar apps re-fetch it on their own schedule.
export const GET: APIRoute = () =>
  new Response(
    buildDeadlinesCalendar(DEADLINES, {
      name: "SE31 Nest — Deadlines",
      description: "Unofficial SE31 dates and deadlines from SE31 Nest. Confirm with official Waterloo sources.",
      uidDomain: "se31-nest",
      now: new Date(),
    }),
    { headers: { "Content-Type": "text/calendar; charset=utf-8" } },
  );

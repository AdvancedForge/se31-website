import type { Deadline } from "../data/types";
import { getStatusFromTimes, type DeadlineStatus } from "../utils/date";

/*
 * Deadline statuses are computed in the visitor's browser so the site stays
 * correct between deploys. The build renders a sensible no-JS fallback; this
 * script then corrects anything that has moved on since the build.
 *
 * Markup contract (see DeadlineCard.astro, deadlines.astro, index.astro):
 *   [data-deadline]            data-type, data-start, data-end (ms timestamps)
 *   [data-bucket="<status>"]   a section holding [data-bucket-list] and [data-bucket-empty]
 *   [data-now-slot]            holds [data-now-candidate] items (sorted) and one [data-now-fallback]
 *   [data-now-label]           inside a candidate; gets data-label-<status> text
 */

function statusOf(el: HTMLElement, now: number): DeadlineStatus {
  return getStatusFromTimes(
    el.dataset.type as Deadline["deadlineType"],
    Number(el.dataset.start),
    Number(el.dataset.end),
    now,
  );
}

function refreshDeadlineBuckets(now: number) {
  const buckets = new Map<string, HTMLElement>();
  document.querySelectorAll<HTMLElement>("[data-bucket]").forEach((bucket) => {
    buckets.set(bucket.dataset.bucket!, bucket);
  });
  if (buckets.size === 0) return;

  const cards = [...document.querySelectorAll<HTMLElement>("[data-bucket] [data-deadline]")];
  cards.forEach((card) => {
    card.dataset.status = statusOf(card, now);
  });

  buckets.forEach((bucket, status) => {
    const list = bucket.querySelector<HTMLElement>("[data-bucket-list]")!;
    const empty = bucket.querySelector<HTMLElement>("[data-bucket-empty]");
    const direction = status === "past" ? -1 : 1;
    const members = cards
      .filter((card) => card.dataset.status === status)
      .sort((a, b) => direction * (Number(a.dataset.start) - Number(b.dataset.start)));

    // Only touch the DOM when membership or order changed, so hydrated
    // countdown islands are not detached on every refresh.
    const current = [...list.children];
    const unchanged = current.length === members.length && members.every((card, i) => current[i] === card);
    if (!unchanged) list.replaceChildren(...members);
    list.hidden = members.length === 0;
    if (empty) empty.hidden = members.length > 0;
    if (bucket.hasAttribute("data-hide-when-empty")) bucket.hidden = members.length === 0;
  });
}

function refreshNowSlots(now: number) {
  document.querySelectorAll<HTMLElement>("[data-now-slot]").forEach((slot) => {
    const candidates = [...slot.querySelectorAll<HTMLElement>("[data-now-candidate]")];
    const fallback = slot.querySelector<HTMLElement>("[data-now-fallback]");
    const chosen = candidates.find((candidate) => statusOf(candidate, now) !== "past");

    candidates.forEach((candidate) => {
      candidate.hidden = candidate !== chosen;
    });
    if (fallback) fallback.hidden = Boolean(chosen);

    if (chosen) {
      const label = chosen.querySelector<HTMLElement>("[data-now-label]");
      const text = label?.dataset[`label${statusOf(chosen, now) === "ongoing" ? "Ongoing" : "Upcoming"}`];
      if (label && text) label.textContent = text;
    }
  });
}

function refresh() {
  const now = Date.now();
  refreshDeadlineBuckets(now);
  refreshNowSlots(now);
}

refresh();
// Keep long-open tabs honest without a reload.
window.setInterval(refresh, 60_000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refresh();
});

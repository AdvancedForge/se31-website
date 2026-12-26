import assert from "node:assert/strict";
import test from "node:test";

import { COURSES, COURSE_TERM_INFO, getCoursesForTerm } from "../src/data/courses.ts";
import { COOP_FACTS, COOP_HELP, COOP_STEPS } from "../src/data/coop.ts";
import { CONTACT_GROUPS, URGENT_HELP } from "../src/data/contacts.ts";
import { DEADLINES } from "../src/data/deadlines.ts";
import { TIP_TOPICS, TIPS } from "../src/data/tips.ts";
import { QUICK_LAUNCH, RESOURCES } from "../src/data/resources.ts";
import { SITE_CONFIG } from "../src/data/siteConfig.ts";

test("deadline IDs are unique", () => {
  const ids = DEADLINES.map((deadline) => deadline.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("verified deadlines have valid sources and review dates", () => {
  for (const deadline of DEADLINES.filter((item) => item.verified)) {
    assert.doesNotThrow(() => new URL(deadline.sourceUrl), `${deadline.id} needs a valid source URL`);
    assert.match(deadline.lastVerified, /^\d{4}-\d{2}-\d{2}$/, `${deadline.id} needs a review date`);
  }
});

test("resource URLs are valid and unique", () => {
  const urls = RESOURCES.map((resource) => resource.url);
  for (const url of urls) assert.doesNotThrow(() => new URL(url));
  assert.equal(new Set(urls).size, urls.length);
});

test("quick launch contains unique official platform resources", () => {
  const titles = QUICK_LAUNCH.map((item) => item.resourceTitle);
  const labels = QUICK_LAUNCH.map((item) => item.label);
  assert.equal(new Set(titles).size, titles.length);
  assert.equal(new Set(labels).size, labels.length);

  for (const title of titles) {
    const resource = RESOURCES.find((item) => item.title === title);
    assert.ok(resource, `${title} needs a matching resource`);
    assert.equal(resource.official, true, `${title} should be an official platform`);
    assert.equal(new URL(resource.url).protocol, "https:", `${title} should use HTTPS`);
  }
});

test("site ownership points to the canonical AdvancedForge locations", () => {
  assert.equal(SITE_CONFIG.githubUrl, "https://github.com/AdvancedForge/se31-website");
  assert.equal(SITE_CONFIG.siteUrl, "https://advancedforge.github.io/se31-website/");
});

test("site identity uses the SE31 Nest brand", () => {
  assert.equal(SITE_CONFIG.siteTitle, "SE31 Nest");
  assert.equal(SITE_CONFIG.tagline, "Our cohort, all in one place.");
});

test("course guides have unique slugs, a known term, and valid sources", () => {
  const slugs = COURSES.map((course) => course.slug);
  assert.equal(new Set(slugs).size, slugs.length);

  for (const course of COURSES) {
    assert.ok(course.term in COURSE_TERM_INFO, `${course.code} has an unknown term`);
    for (const source of [course.primarySource, ...(course.extraSources ?? [])]) {
      assert.equal(new URL(source.url).protocol, "https:", `${course.code}: ${source.label} should use HTTPS`);
    }
    assert.equal(course.highlights.length, 4, `${course.code} highlight grid is laid out for four items`);
  }
});

test("each first-year term lists its required courses", () => {
  const codes = (term: "1A" | "1B") => getCoursesForTerm(term).map((course) => course.code).sort();
  assert.deepEqual(codes("1A"), ["CHE 102", "CS 137", "MATH 115", "MATH 117", "MATH 135", "SE 101"]);
  assert.deepEqual(codes("1B"), ["CS 138", "ECE 124", "ECE 140", "ECE 192", "MATH 119", "SE 102"]);
});

test("co-op and contact pages cite valid HTTPS sources", () => {
  const urls = [
    ...COOP_STEPS.map((step) => step.source.url),
    ...COOP_FACTS.map((fact) => fact.source.url),
    ...COOP_HELP.map((item) => item.url),
    ...URGENT_HELP.map((entry) => entry.url),
    ...CONTACT_GROUPS.flatMap((group) => group.entries.map((entry) => entry.url)),
  ];
  for (const url of urls) assert.equal(new URL(url).protocol, "https:", url);
  const groupIds = CONTACT_GROUPS.map((group) => group.id);
  assert.equal(new Set(groupIds).size, groupIds.length);
});

test("the co-op page has dated co-op deadlines to show", () => {
  assert.ok(DEADLINES.filter((deadline) => deadline.category === "co-op").length >= 5);
});

test("tips use known topics and internal sources point at real pages", () => {
  const pages = ["timetable", "courses", "co-op", "help", "deadlines"];
  for (const tip of TIPS) {
    assert.ok(TIP_TOPICS.includes(tip.topic), tip.text);
    if (tip.source && !/^https?:/.test(tip.source.url)) {
      const page = tip.source.url.split(/[/#]/)[0];
      assert.ok(pages.includes(page), `${tip.source.url} is not a known page`);
      if (page === "courses" && tip.source.url.startsWith("courses/")) {
        assert.ok(COURSES.some((course) => `courses/${course.slug}` === tip.source!.url), tip.source.url);
      }
    }
  }
});

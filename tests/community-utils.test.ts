import test from "node:test";
import assert from "node:assert/strict";

import {
  CHANNELS,
  CHALLENGE,
  ECOSYSTEM,
  EVENTS,
  HERO_IMAGE,
  HOME_FAQS,
  HOW_IT_WORKS,
  JOIN,
  METRICS,
  OG_IMAGE,
  PARTNERSHIPS,
  PHILOSOPHY,
  PILLARS,
  PRINCIPLES,
  SITE,
  TEAM,
  VALUES,
} from "../src/content/nova-gen";
import {
  findEmDashes,
  getChallengeEntryByCode,
  getConfirmedTeamSummary,
  getPublicChannelNames,
  hasInternalInnovationTeamChannel,
  sanitizeExternalUrl,
} from "../src/lib/community-utils";

test("community spaces contain exactly 6 public channels and exclude Innovation Team", () => {
  const names = getPublicChannelNames();
  assert.equal(names.length, 6);
  assert.equal(hasInternalInnovationTeamChannel(), false);
  assert.deepEqual(names, [
    "General Chat",
    "Jobs & Leads",
    "Events & Resources",
    "Announcements",
    "Content Creators",
    "Project Reviews",
  ]);
});

test("all exported site copy contains zero em dashes", () => {
  const serialized = JSON.stringify({
    SITE,
    METRICS,
    PILLARS,
    PHILOSOPHY,
    HOW_IT_WORKS,
    PRINCIPLES,
    ECOSYSTEM,
    CHANNELS,
    VALUES,
    TEAM,
    CHALLENGE,
    EVENTS,
    PARTNERSHIPS,
    HOME_FAQS,
    JOIN,
  });
  assert.deepEqual(findEmDashes(serialized), []);
});

test("confirmed team roster includes all 5 community leads and moderators", () => {
  const summary = getConfirmedTeamSummary();
  assert.equal(summary.length, 5);
  assert.ok(summary.includes("Tomiwa Sanni: Founder & Community Lead"));
  assert.ok(summary.includes("Angel Batubo: Second Community Lead"));
  assert.ok(summary.includes("Awoyale Olamilekan (Laycon): Community Manager"));
  assert.ok(summary.includes("Valian Sajoh: Community Moderator"));
  assert.ok(summary.includes("Sunday Esther (Essy): Community Moderator"));
});

test("challenge lookup resolves Task 03-04 entry with deliverables and X results link", () => {
  const entry = getChallengeEntryByCode("Task 03-04");
  assert.ok(entry);
  assert.equal(entry.title, "Farm to Future: The Scenario");
  assert.equal(entry.status, "Completed");
  assert.equal(entry.deliverables.length, 3);
  assert.ok(entry.resultsUrl?.startsWith("https://"));
});

test("hero, OG, and team assets resolve under public /images and external URLs sanitize cleanly", () => {
  assert.ok(HERO_IMAGE.startsWith("/images/"));
  assert.equal(HERO_IMAGE.includes("/assets/aistudio/"), false);
  assert.equal(OG_IMAGE, "/images/og-image.jpg");
  assert.equal(sanitizeExternalUrl(SITE.tallyUrl), "https://tally.so/r/xVJBLr");
  assert.equal(
    sanitizeExternalUrl("mailto:novagen.hub@outlook.com"),
    "mailto:novagen.hub@outlook.com",
  );
  assert.equal(sanitizeExternalUrl("/about"), "/about");
  assert.equal(sanitizeExternalUrl("javascript:alert(1)"), "#");
  assert.equal(sanitizeExternalUrl("data:text/html,<script>alert(1)</script>"), "#");
});

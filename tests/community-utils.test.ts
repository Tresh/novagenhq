import test from "node:test";
import assert from "node:assert/strict";

import {
  CHANNELS,
  CHALLENGE,
  ECOSYSTEM,
  EVENTS,
  HOME_FAQS,
  HOW_IT_WORKS,
  JOIN,
  METRICS,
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

test("challenge lookup resolves Task 03-04 entry with deliverables", () => {
  const entry = getChallengeEntryByCode("Task 03-04");
  assert.ok(entry);
  assert.equal(entry.title, "Farm to Future: The Scenario");
  assert.equal(entry.deliverables.length, 3);
});

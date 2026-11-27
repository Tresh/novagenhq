import { CHANNELS, CHALLENGE, TEAM } from "@/content/nova-gen";

export function findEmDashes(input: string): string[] {
  const matches: string[] = [];
  if (input.includes("\u2014")) {
    matches.push(input);
  }
  return matches;
}

export function getPublicChannelNames(): string[] {
  return CHANNELS.map((c) => c.name);
}

export function hasInternalInnovationTeamChannel(): boolean {
  return CHANNELS.some((c) => c.name.toLowerCase().includes("innovation team"));
}

export function getConfirmedTeamSummary(): string[] {
  return TEAM.map((member) => `${member.name}: ${member.role}`);
}

export function getChallengeEntryByCode(code: string) {
  return CHALLENGE.entries.find((entry) => entry.code === code) ?? null;
}

const ALLOWED_URL_PROTOCOLS = new Set(["https:", "http:", "mailto:"]);

export function sanitizeExternalUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "#";
  if (trimmed.startsWith("/")) return trimmed;

  try {
    const parsed = new URL(trimmed);
    return ALLOWED_URL_PROTOCOLS.has(parsed.protocol) ? parsed.toString() : "#";
  } catch {
    return "#";
  }
}

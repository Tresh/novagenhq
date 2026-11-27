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

import { hackathon2026 } from "./2026";
import { hackathonAccessibility2027 } from "./accessibility-2027";
import type { Hackathon } from "./types";

export const hackathons: Hackathon[] = [hackathonAccessibility2027, hackathon2026];

export function getHackathon(slug: string): Hackathon | undefined {
  return hackathons.find((h) => h.slug === slug);
}

export function getCurrentHackathon(): Hackathon | undefined {
  return hackathons.find((h) => h.status === "current") ?? hackathons[0];
}

export function getPastHackathons(): Hackathon[] {
  return hackathons.filter((h) => h.status === "past");
}

export function hackathonSlugs(): string[] {
  return hackathons.map((h) => h.slug);
}

export type { Hackathon } from "./types";

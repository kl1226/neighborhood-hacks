import type { Hackathon, PrizeSection, PrizeTier } from "./types";

function tierValue(tier: PrizeTier): number {
  if (!tier.valueAmount) return 0;
  const winnerCount = typeof tier.winners === "number" ? tier.winners : 1;
  return tier.valueAmount * winnerCount;
}

export function getPrizeSectionValue(prizes: PrizeSection): number {
  return [...prizes.overall, ...prizes.category, ...prizes.participant].reduce(
    (total, tier) => total + tierValue(tier),
    0,
  );
}

export function getTotalPrizeValue(hackathon: Hackathon): number {
  return getPrizeSectionValue(hackathon.prizes);
}

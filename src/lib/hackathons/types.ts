export type HackathonStatus = "current" | "past" | "upcoming";

export type HackathonLink = { label: string; href: string; external?: boolean };

export type HackathonTrack = { num: string; title: string; description: string };

export type HackathonTimelineItem = {
  date: string;
  title: string;
  description: string;
  link?: string;
  linkLabel?: string;
};

export type HackathonRound = {
  round: string;
  title: string;
  judges: string;
  description: string;
};

export type RubricItem = {
  criterion: string;
  weight: string;
  what: string;
};

export type PrizeItem = { label: string; note?: string };

export type PrizeTier = {
  place?: string;
  title: string;
  value?: string;
  /** Per-winner cash/credit value in USD, used to compute the total prize value. */
  valueAmount?: number;
  winners?: number | string;
  winnerLabel?: string;
  valueLabel?: string;
  items?: PrizeItem[];
  certificate?: string;
  noCashFootnote?: boolean;
  highlight?: boolean;
  description?: string;
};

export type PrizeSection = {
  overall: PrizeTier[];
  category: PrizeTier[];
  participant: PrizeTier[];
};

export type Sponsor = {
  name: string;
  tier?: "title" | "supporting";
  contribution?: string;
  logo?: string;
  logoClassName?: string;
  url?: string;
};

export type Partner = {
  name: string;
  url: string;
  logo: string;
  description: string;
};

export type JudgeCompany = { name: string; logo: string };

export type Judge = {
  name: string;
  title: string;
  company: string;
  credential?: string;
  image?: string;
};

export type RuleSection = {
  title: string;
  intro?: string;
  bullets?: string[];
  paragraphs?: string[];
  style?: "plain" | "paper" | "rough" | "dashed";
  tilt?: "none" | "right" | "left" | "slight";
  orderedTitle?: boolean;
};

export type SubmissionRequirement = string;

export type Hackathon = {
  slug: string;
  displayName: string;
  shortName: string;
  heroLabel: string;
  status: HackathonStatus;
  format: string;
  dateLabel: string;
  locationLabel: string;
  teamLabel: string;
  ageLabel: string;
  participantCountLabel: string;
  prizeValueLabel: string;
  description: string;
  prompt: { title: string; text: string; note?: string };
  tracksIntro?: string;
  tracks: HackathonTrack[];
  timeline: HackathonTimelineItem[];
  judgingRounds: HackathonRound[];
  rubric: RubricItem[];
  rubricNote?: string;
  prizes: PrizeSection;
  sponsors: Sponsor[];
  partners: Partner[];
  judgeCompanies: JudgeCompany[];
  judges: Judge[];
  rules: RuleSection[];
  submissionRequirements: string[];
  devpostUrl: string;
  devpostCtaLabel: string;
  discordUrl: string;
  hasResults: boolean;
  resultsLabel?: string;
  winners: { title: string; description: string }[];
  stats: { label: string; value: string }[];
  seoDescription: string;
};

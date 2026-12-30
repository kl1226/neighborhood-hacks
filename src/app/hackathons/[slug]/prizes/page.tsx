import { notFound } from "next/navigation";
import Link from "next/link";
import SponsorLogo from "@/components/SponsorLogo";
import SponsorsStripe from "@/components/SponsorsStripe";
import { getHackathon, hackathonSlugs } from "@/lib/hackathons";
import { getTotalPrizeValue } from "@/lib/hackathons/prize-values";
import type { Hackathon, Sponsor } from "@/lib/hackathons/types";
import { createHackathonMetadata } from "@/lib/seo";
import {
  TOTAL_PRIZE_VALUE,
  BACKBOARD_WINNER_COUNT,
  FREE_DOMAIN_COUNT,
  FINALIST_COUNT,
} from "@/lib/sponsors";

export function generateStaticParams() { return hackathonSlugs().map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug);
  return h ? createHackathonMetadata(h, "prizes", "Prizes") : {};
}

type PrizeItem = { label: string; note?: string };

type OverallPrize = {
  place: string;
  title: string;
  value: string;
  winners: number | string;
  certificate?: string;
  noCashFootnote?: boolean;
  highlight?: boolean;
  items: PrizeItem[];
};

type CategoryAward = {
  title: string;
  value: string;
  winners: number | string;
  noCashFootnote?: boolean;
  items: PrizeItem[];
};

type ParticipantPrize = {
  title: string;
  value?: string;
  valueLabel?: string;
  winners?: number | string;
  winnerLabel?: string;
  description: string;
  noCashFootnote?: boolean;
};

function PrizeItems({ items }: { items: PrizeItem[] }) {
  return (
    <ul className="font-mono text-sm text-gray text-left max-w-md mx-auto space-y-3 mb-4 font-semibold">
      {items.map((item) => (
        <li key={item.label} className="flex items-baseline gap-2">
          <span className="text-accent">·</span>
          <span>
            {item.label}
            {item.note && (
              <>
                <span> — </span>
                <span className="text-accent">{item.note}</span>
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

function NoCashFootnote() {
  return (
    <p className="font-mono text-[11px] italic text-accent leading-relaxed font-semibold">
      ⚠️ THIS IS NOT A CASH PRIZE
    </p>
  );
}

function PrizesLayout({
  totalValue,
  totalValueNote,
  devpostUrl,
  overall,
  category,
  participant,
  challengeHref,
  hackathonSponsors = [],
  showGlobalSponsors = false,
}: {
  totalValue: string;
  totalValueNote: string;
  devpostUrl: string;
  overall: OverallPrize[];
  category: CategoryAward[];
  participant: ParticipantPrize[];
  challengeHref: string;
  hackathonSponsors?: Sponsor[];
  showGlobalSponsors?: boolean;
}) {
  return (
    <section className="min-h-screen px-4 sm:px-8 pt-24 pb-16">
      <div className="max-w-4xl mx-auto md:ml-24 lg:ml-40">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-6 font-semibold">PAGE_006 / PRIZES &amp; SPONSORS</div>
        <h1 className="font-display text-5xl sm:text-7xl font-bold text-off-white mb-2">PRIZES</h1>
        <p className="font-hand text-2xl text-accent mb-16 tilt-left">what you&apos;re competing for</p>
        <div className="rough-border-accent p-6 sm:p-8 mb-16 text-center tilt-slight">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-2 font-semibold">TOTAL PRIZE VALUE</div>
          <div className="font-display text-4xl sm:text-6xl font-bold text-accent">{totalValue}</div>
          <p className="font-mono text-sm text-gray mt-3 max-w-md mx-auto font-semibold">{totalValueNote}, as listed on <a href={devpostUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline">Devpost</a>.</p>
        </div>
        <div className="mb-16">
          <h2 className="font-display text-2xl font-bold text-off-white mb-6">OVERALL WINNERS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {overall.map((prize, i) => (
              <div key={prize.title} className={`p-5 sm:p-6 lg:p-8 text-center ${prize.highlight ? "rough-border-accent tilt-slight" : i === 1 ? "rough-border tilt-right" : "dashed-border tilt-left"}`}>
                <div className="font-hand text-4xl mb-4">{prize.place}</div>
                <h3 className="font-display text-lg font-bold text-off-white mb-2">{prize.title}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-dim mb-3 font-semibold">{prize.winners} WINNER{prize.winners === 1 ? "" : "S"}</p>
                <p className="font-display text-3xl font-bold text-accent mb-4">{prize.value}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-dim mb-4 font-semibold">PRIZE VALUE</p>
                <PrizeItems items={prize.items} />
                {prize.certificate && <p className="font-mono text-sm text-gray italic text-center max-w-md mx-auto mb-4 font-semibold">{prize.certificate}</p>}
                {prize.noCashFootnote && <NoCashFootnote />}
              </div>
            ))}
          </div>
        </div>
        {category.length > 0 && (
          <div className="mb-16">
            <h2 className="font-display text-2xl font-bold text-off-white mb-6">CATEGORY AWARDS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {category.map((award, i) => (
                <div key={award.title} className={`p-6 text-center ${i === 0 ? "rough-border tilt-left" : "dashed-border"}`}>
                  <h3 className="font-display text-lg font-bold text-off-white mb-2">{award.title}</h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-dim mb-3 font-semibold">{award.winners} WINNER{award.winners === 1 ? "" : "S"}</p>
                  <p className="font-mono text-sm text-accent font-semibold mb-3">{award.value} VALUE</p>
                  <PrizeItems items={award.items} />
                  {award.noCashFootnote && <NoCashFootnote />}
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="mb-16">
          <h2 className="font-display text-2xl font-bold text-off-white mb-6">PARTICIPANT PRIZES</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {participant.map((prize, i) => (
              <div key={prize.title} className={`p-6 text-center ${i === 1 ? "dashed-border tilt-left" : i === 0 ? "rough-border" : "rough-border-accent tilt-slight"}`}>
                <h3 className="font-display text-lg font-bold text-off-white mb-2">{prize.title}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-dim mb-3 font-semibold">{prize.winnerLabel ?? `${prize.winners} WINNERS`}</p>
                {prize.value && <p className="font-mono text-sm text-accent font-semibold mb-3">{prize.value} {prize.valueLabel ?? "VALUE"}</p>}
                <p className="font-mono text-sm text-gray text-left max-w-md mx-auto mb-4 font-semibold">{prize.description}</p>
                {prize.noCashFootnote && <NoCashFootnote />}
              </div>
            ))}
          </div>
        </div>
        <div className="mb-16">
          <h2 className="font-display text-2xl font-bold text-off-white mb-2">SPONSORS</h2>
          <p className="font-hand text-2xl text-accent mb-8 tilt-left">the people making this possible</p>
          <p className="font-mono text-base text-gray leading-relaxed max-w-2xl mb-8 font-semibold">Neighborhood Hacks is made possible by sponsors who believe in giving students the tools to solve problems in their own communities. Their support makes these awards possible — thank you!</p>
          {hackathonSponsors.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-12 gap-y-8 mb-10">
              {hackathonSponsors.map((sponsor, i) => (
                <SponsorLogo
                  key={sponsor.name}
                  src={sponsor.logo}
                  name={sponsor.name}
                  logoClassName={sponsor.logoClassName}
                  url={sponsor.url}
                  tilt={i % 2 === 0 ? "tilt-right" : "tilt-left"}
                />
              ))}
            </div>
          )}
          {showGlobalSponsors && <SponsorsStripe />}
        </div>
        <div className="paper-cut p-5 sm:p-8 text-center mb-12 tilt-right">
          <h2 className="font-display text-2xl font-bold text-near-black mb-4">WANT TO SUPPORT THE NEXT GENERATION?</h2>
          <p className="font-mono text-base text-near-black/80 mb-6 max-w-xl mx-auto font-semibold">Sponsor Neighborhood Hacks and connect with young builders from around the world.</p>
          <a href="mailto:contact@neighborhoodhacks.org" className="inline-block font-mono text-sm uppercase tracking-[0.15em] bg-near-black text-off-white px-4 sm:px-8 py-3 hover:bg-accent hover:text-near-black transition-colors font-semibold">BECOME A SPONSOR →</a>
        </div>
        <div className="text-center"><Link href={challengeHref} className="inline-block font-mono text-sm uppercase tracking-[0.15em] text-near-black bg-accent px-8 py-4 hover:bg-off-white transition-colors font-semibold">SEE THE CHALLENGE →</Link></div>
      </div>
    </section>
  );
}

function Legacy2026Prizes() {
  const prizes: OverallPrize[] = [
    {
      place: "🥇", title: "GRAND PRIZE", value: "$10,468", winners: 1, certificate: "Neighborhood Hacks First Place Certificate", noCashFootnote: false, highlight: true,
      items: [
        { label: "$125 in cash" }, { label: "Momen credits", note: "$2,000 worth" },
        { label: "MojoAuth one-year license", note: "$600 worth" }, { label: "Formaloo paid workspace credits", note: "$500 worth" },
        { label: "Spine one-year professional license", note: "$379 worth" }, { label: "Mobbin Pro for three months", note: "$45 worth" },
        { label: "Pyxel Edit license", note: "$9 worth" }, { label: "Deployxa credits", note: "$1,000 worth" },
        { label: "Deployxa Team access for six months", note: "$354 worth" }, { label: "Agentboxd Team plan for six months", note: "$360 worth" },
        { label: "DevSwarm Pro one-year subscription", note: "$96 worth" }, { label: "Wasmer hosting credits", note: "$5,000 worth" },
        { label: "Wasmer Pro one-year subscription", note: "$120" },
      ],
    },
    {
      place: "🥈", title: "SECOND PLACE", value: "$4,449", winners: 1, certificate: "Neighborhood Hacks Second Place Certificate", noCashFootnote: false, highlight: false,
      items: [
        { label: "$25 in cash" }, { label: "MojoAuth one-year license", note: "$600 worth" },
        { label: "Formaloo paid workspace credits", note: "$500 worth" }, { label: "Mobbin Pro for three months", note: "$45 worth" },
        { label: "Pyxel Edit license", note: "$9 worth" }, { label: "Deployxa credits", note: "$500 worth" },
        { label: "Deployxa Pro access for six months", note: "$174 worth" }, { label: "DevSwarm Pro one-year subscription", note: "$96 worth" },
        { label: "Wasmer hosting credits", note: "$2,500 worth" }, { label: "Wasmer Pro one-year subscription", note: "$120" },
      ],
    },
    {
      place: "🥉", title: "THIRD PLACE", value: "$2,674", winners: 1, certificate: "Neighborhood Hacks Third Place Certificate", noCashFootnote: true, highlight: false,
      items: [
        { label: "MojoAuth one-year license", note: "$600 worth" }, { label: "Formaloo paid workspace credits", note: "$500 worth" },
        { label: "Mobbin Pro for three months", note: "$45 worth" }, { label: "Pyxel Edit license", note: "$9 worth" },
        { label: "Deployxa credits", note: "$250 worth" }, { label: "Deployxa Pro access for six months", note: "$174 worth" },
        { label: "DevSwarm Pro one-year subscription", note: "$96 worth" }, { label: "Wasmer hosting credits", note: "$1,000 worth" },
        { label: "Wasmer Pro one-year subscription", note: "$120" },
      ],
    },
  ];

  const categoryAwards: CategoryAward[] = [
    { title: "MOST UNIQUE SOLUTION", value: "$750", winners: 1, noCashFootnote: true, items: [
      { label: "MojoAuth one-year license", note: "$600 worth" }, { label: "Mobbin Pro for three months", note: "$45 worth" },
      { label: "Pyxel Edit license", note: "$9 worth" }, { label: "DevSwarm Pro one-year subscription", note: "$96 worth" },
      { label: "Wasmer Pro one-year subscription", note: "$120 worth per winning participant" },
    ] },
    { title: "BEST TECHNICAL EXECUTION", value: "$750", winners: 1, noCashFootnote: true, items: [
      { label: "MojoAuth one-year license", note: "$600 worth" }, { label: "Mobbin Pro for three months", note: "$45 worth" },
      { label: "Pyxel Edit license", note: "$9 worth" }, { label: "DevSwarm Pro one-year subscription", note: "$96 worth" },
      { label: "Wasmer Pro one-year subscription", note: "$120 worth per winning participant" },
    ] },
  ];

  const participantPrizes: ParticipantPrize[] = [
    { title: "MOMEN CREDITS", value: "$135", winners: "100", description: "All participants receive $135 in Momen credits and access to an optional Momen workshop.", noCashFootnote: true },
    { title: "MOBBIN PRO AWARD", value: "$45", winners: "235", description: "The first 235 requests after the hackathon receive three months of Mobbin Pro.", noCashFootnote: true },
    { title: "DEPLOYXA HOSTING AWARD", value: "$27", winners: "200", description: "Free hosting for participating teams during Neighborhood Hacks and for 90 days afterward, including databases, TLS, and custom domains. A Deployxa engineer will be available in Discord.", noCashFootnote: true },
    { title: "XYZ DOMAIN AWARDS", value: "$15", winners: `${FREE_DOMAIN_COUNT}`, description: "The first 100 requests after the hackathon receive a free .xyz domain for one year (about $15 value each).", noCashFootnote: true },
    { title: "AGENTBOXD BUILDER PLAN AWARD", value: "$15", winners: "200", description: "Participants aged 16 or older receive 30 days of Agentboxd Builder.", noCashFootnote: true },
    { title: "BACKBOARD DEVELOPER CREDITS", value: "$10", winners: `${BACKBOARD_WINNER_COUNT}`, description: "$10 in developer credits for Backboard's Unified API, Studio, R-CLI, and Terminal Bench, available to Neighborhood Hacks participants.", noCashFootnote: true },
    { title: "DEVSWARM PRO AWARD", value: "$8", winners: "100", description: "Participants receive one month of DevSwarm Pro ($8 worth).", noCashFootnote: true },
    { title: "WASMER PRO AWARD", value: "$30", winners: "100", description: "All participants receive Wasmer Pro for three months ($30).", noCashFootnote: true },
    { title: "RISE RESEARCH DISCOUNT", value: "$250", valueLabel: "DISCOUNT", winnerLabel: "ALL PARTICIPANTS", description: "$250 off the RISE education research program for all participants.", noCashFootnote: true },
    { title: "FINALIST CERTIFICATION", winners: `${FINALIST_COUNT}`, description: "The top 10 submissions receive an official Neighborhood Hacks Finalist Certificate.", noCashFootnote: false },
  ];

  return (
    <PrizesLayout
      totalValue={`$${TOTAL_PRIZE_VALUE.toLocaleString("en-US")}+`}
      totalValueNote="Combined cash and non-cash prize value"
      devpostUrl="https://neighborhood-hacks-2026.devpost.com/"
      overall={prizes}
      category={categoryAwards}
      participant={participantPrizes}
      challengeHref="/hackathons/2026/challenge/"
      showGlobalSponsors
    />
  );
}

function HackathonPrizes({ hackathon }: { hackathon: Hackathon }) {
  const totalValue = getTotalPrizeValue(hackathon);
  const overall: OverallPrize[] = hackathon.prizes.overall.map((tier) => ({
    place: tier.place ?? "",
    title: tier.title,
    value: tier.value ?? "",
    winners: tier.winners ?? 1,
    certificate: tier.certificate,
    noCashFootnote: tier.noCashFootnote,
    highlight: tier.highlight,
    items: tier.items ?? [],
  }));
  const category: CategoryAward[] = hackathon.prizes.category.map((tier) => ({
    title: tier.title,
    value: tier.value ?? "",
    winners: tier.winners ?? 1,
    noCashFootnote: tier.noCashFootnote,
    items: tier.items ?? [],
  }));
  const participant: ParticipantPrize[] = hackathon.prizes.participant.map((tier) => ({
    title: tier.title,
    value: tier.value,
    valueLabel: tier.valueLabel,
    winners: tier.winners,
    winnerLabel: tier.winnerLabel,
    description: tier.description ?? "",
    noCashFootnote: tier.noCashFootnote,
  }));

  return (
    <PrizesLayout
      totalValue={`$${totalValue.toLocaleString("en-US")}`}
      totalValueNote={hackathon.slug === "accessibility-2027" ? "Estimated non-cash sponsor prize value based on 500 participants and one member per winning team for CodeCrafters; every member of each winning team receives the CodeCrafters membership" : "Combined non-cash sponsor prize value"}
      devpostUrl={hackathon.devpostUrl}
      overall={overall}
      category={category}
      participant={participant}
      challengeHref={`/hackathons/${hackathon.slug}/challenge/`}
      hackathonSponsors={hackathon.sponsors}
    />
  );
}

export default async function PrizesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug); if (!h) notFound();
  if (slug === "2026") return <Legacy2026Prizes />;
  return <HackathonPrizes hackathon={h} />;
}

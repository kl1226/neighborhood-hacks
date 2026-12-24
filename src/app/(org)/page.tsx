import Link from "next/link";
import SponsorLogo from "@/components/SponsorLogo";
import StructuredData from "@/components/StructuredData";
import { createPageMetadata, HOME_DESCRIPTION, HOME_TITLE } from "@/lib/seo";
import { websiteStructuredData } from "@/lib/structured-data";
import { getCurrentHackathon, getPastHackathons } from "@/lib/hackathons";

export const metadata = createPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

export default function Home() {
  const current = getCurrentHackathon();
  const past = getPastHackathons();

  return (
    <>
      <StructuredData data={websiteStructuredData} />
      <section className="min-h-[82vh] flex items-center relative px-4 sm:px-8 pt-20 pb-16">
        <div className="w-full min-w-0 max-w-5xl ml-0 md:ml-12 lg:ml-24 xl:ml-40 relative">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-6 font-semibold">
              STUDENT-LED HACKATHONS
          </div>
          <h1 className="font-display text-[clamp(2.4rem,11vw,10rem)] font-bold text-off-white leading-[0.85] mb-8">
            NEIGHBORHOOD
            <br />
            <span className="text-accent">HACKS</span>
          </h1>
          <p className="font-hand text-3xl md:text-4xl text-dim mb-8 tilt-left">
            Build locally, share globally
          </p>
          <p className="font-mono text-sm sm:text-base text-gray leading-relaxed max-w-xl mb-12 font-semibold">
              We organize student hackathons where young builders identify real problems,
              work with their communities, and ship useful technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
              {current && (
                <Link
                  href={`/hackathons/${current.slug}/`}
                  className="rough-border-accent bg-accent text-near-black font-mono text-sm uppercase tracking-[0.15em] px-8 py-4 hover:bg-off-white transition-colors text-center font-semibold"
                >
                  CURRENT HACKATHON →
                </Link>
              )}
            <a
              href="https://discord.gg/rS2nmaqpzG"
              target="_blank"
              rel="noopener noreferrer"
              className="rough-border font-mono text-sm uppercase tracking-[0.15em] text-off-white px-8 py-4 hover:text-accent hover:border-accent transition-colors text-center font-semibold"
            >
              JOIN DISCORD ↗
            </a>
          </div>
        </div>
      </section>
      {current && (
        <section className="py-20 px-4 sm:px-8 border-t border-grid">
          <div className="max-w-5xl mx-auto">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-4">Current hackathon</p>
            <div className="paper-cut p-8 md:p-12 tilt-slight">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-near-black mb-4">{current.displayName}</h2>
              <p className="font-hand text-xl text-near-black/70 mb-6">{current.tagline}</p>
              <p className="font-mono text-sm text-near-black/80 mb-8 max-w-2xl font-semibold">{current.description}</p>
              <Link href={`/hackathons/${current.slug}/`} className="inline-block font-mono text-sm uppercase tracking-[0.15em] bg-near-black text-off-white px-6 py-3 hover:bg-accent hover:text-near-black">
                Explore hackathon →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Current sponsors */}
      {current && current.sponsors.length > 0 && (
        <section className="py-16 px-4 sm:px-8 border-t border-grid">
          <div className="max-w-5xl mx-auto">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-8">Current sponsors</p>
            <div className="flex flex-wrap items-center gap-x-12 gap-y-8">
              {current.sponsors.map((sponsor, i) => (
                <SponsorLogo
                  key={sponsor.name}
                  src={sponsor.logo}
                  name={sponsor.name}
                  logoClassName={sponsor.logoClassName}
                  url={sponsor.url}
                  tilt={i % 2 === 0 ? "tilt-right" : "tilt-left"}
                />
              ))}
              <span className="font-hand text-dim text-2xl tilt-right">+ more coming</span>
            </div>
          </div>
        </section>
      )}

      {/* Why Neighborhood Hacks */}
      <section className="py-24 px-4 sm:px-8 border-t border-grid">
        <div className="max-w-6xl mx-auto">
          {/* Section header — handwritten annotation */}
          <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:gap-4 mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-off-white">
              WHY THIS?
            </h2>
            <span className="font-hand text-accent text-xl sm:mb-1 whitespace-nowrap">
              (glad you asked)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 — paper cutout */}
            <div className="paper-cut p-6 sm:p-8 card-hover tilt-right">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-near-black/50 mb-3 font-semibold">
                001
              </div>
              <h3 className="font-display text-xl font-bold text-near-black mb-3">
                ROOTED IN REALITY
              </h3>
              <p className="font-mono text-base text-near-black/80 leading-relaxed font-semibold">
                Every project starts with a real problem the team has personally
                seen — not a hypothetical &quot;wouldn&apos;t it be cool
                if.&quot; You know your neighborhood better than anyone.
              </p>
            </div>

            {/* Card 2 — rough border */}
            <div className="rough-border p-6 sm:p-8 card-hover tilt-right">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-3 font-semibold">
                002
              </div>
              <h3 className="font-display text-xl font-bold text-off-white mb-3">
                TRULY GLOBAL
              </h3>
              <p className="font-mono text-base text-gray leading-relaxed font-semibold">
                Students from every continent, every background, every skill
                level. Your local problem matters just as much as anyone
                else&apos;s — that&apos;s the whole point.
              </p>
            </div>

            {/* Card 3 — dashed border */}
            <div className="dashed-border p-6 sm:p-8 card-hover tilt-left">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-3 font-semibold">
                003
              </div>
              <h3 className="font-display text-xl font-bold text-off-white mb-3">
                THREE-STAGE REVIEW
              </h3>
              <p className="font-mono text-base text-gray leading-relaxed font-semibold">
                Automated screening checks the requirements, an initial review
                chooses the finalists, and professional judges choose the
                winners.
              </p>
            </div>

            {/* Card 4 — paper cutout */}
            <div className="paper-cut p-6 sm:p-8 card-hover tilt-left">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-near-black/50 mb-3 font-semibold">
                004
              </div>
              <h3 className="font-display text-xl font-bold text-near-black mb-3">
                FOR ALL SKILL LEVELS
              </h3>
              <p className="font-mono text-base text-near-black/80 leading-relaxed font-semibold">
                Whether this is your first hackathon or your tenth, Neighborhood
                Hacks is designed so every skill level has a fair shot at
                building something meaningful.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner — paper strip */}
      <section className="py-20 px-4 sm:px-8 border-t border-grid">
        <div className="max-w-4xl mx-auto">
          <div className="paper-cut p-6 sm:p-12 md:p-16 text-center tilt-slight">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-near-black mb-6">
              READY TO BUILD?
            </h2>
            <p className="font-mono text-base text-near-black/80 mb-8 max-w-lg mx-auto font-semibold">
              Your neighborhood has problems worth solving. Find the current
              challenge or explore the hackathons Neighborhood Hacks has hosted.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {current && (
                <Link
                  href={`/hackathons/${current.slug}/challenge/`}
                  className="font-mono text-sm uppercase tracking-[0.15em] bg-near-black text-off-white px-5 sm:px-8 py-4 hover:bg-accent hover:text-near-black transition-colors font-semibold"
                >
                  SEE THE CHALLENGE
                </Link>
              )}
              {past.length > 0 && (
                <Link
                  href="/hackathons/"
                  className="font-mono text-sm uppercase tracking-[0.15em] text-near-black border-2 border-near-black px-5 sm:px-8 py-4 hover:bg-near-black hover:text-off-white transition-colors font-semibold"
                >
                  VIEW HACKATHONS
                </Link>
              )}
            </div>
          </div>

          {/* Handwritten note */}
          <p className="font-hand text-xl text-dim text-right mt-4 tilt-right">
            no experience needed ↓
          </p>
        </div>
      </section>
    </>
  );
}

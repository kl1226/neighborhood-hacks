import Link from "next/link";
import SponsorLogo from "@/components/SponsorLogo";
import StructuredData from "@/components/StructuredData";
import { createPageMetadata, HOME_DESCRIPTION, HOME_TITLE } from "@/lib/seo";
import { websiteStructuredData } from "@/lib/structured-data";
import { getCurrentHackathon, getPastHackathons } from "@/lib/hackathons";
import { october2026Stats } from "@/lib/hackathons/2026";
import styles from "./hero.module.css";

export const metadata = createPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

const highlights = [
  { value: october2026Stats.participants, label: "Participants", style: "paper-cut tilt-right" },
  { value: october2026Stats.countries, label: "Countries", style: "rough-border tilt-right" },
  { value: october2026Stats.submissions, label: "Submissions", style: "dashed-border tilt-left" },
  { value: october2026Stats.prizeValue, label: "In prizes", style: "paper-cut tilt-left" },
];

export default function Home() {
  const current = getCurrentHackathon();
  const past = getPastHackathons();

  return (
    <>
      <StructuredData data={websiteStructuredData} />
      <section className="min-h-dvh flex items-center px-4 sm:px-8 pt-14">
        <div className={`${styles.hero} @container w-full min-w-0 max-w-5xl md:ml-12 lg:ml-24 xl:ml-40 py-3`}>
          <h1 className="font-display text-[clamp(2.4rem,11vw,10rem)] font-bold text-off-white leading-[0.85]">
            NEIGHBORHOOD{" "}
            <span className="block text-accent">HACKS</span>
          </h1>
          <p className="font-hand text-3xl md:text-4xl text-dim tilt-left">
            Build locally, share globally
          </p>
          <p className="font-mono text-sm sm:text-base text-gray leading-relaxed max-w-xl font-semibold">
            We organize student hackathons where young builders identify real problems,
            work with their communities, and ship useful technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            {current && (
              <Link
                href="/hackathons/"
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
            <div className="paper-cut px-8 py-12 md:px-12 md:py-16 tilt-slight">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-near-black mb-6">{current.displayName}</h2>
              <p className="font-mono text-sm text-near-black/80 mb-11 max-w-2xl font-semibold">{current.description}</p>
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

      <section className="py-24 px-4 sm:px-8 border-t border-grid">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-off-white mb-4">
            WHY THIS?
          </h2>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-10 font-semibold">
            October 2026 hackathon
          </p>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {highlights.map(({ value, label, style }) => (
              <li key={label} className={`${style} card-hover @container py-7 sm:py-10 text-center`}>
                <span className="block font-display text-[min(17cqi,3rem)] font-bold tracking-tight leading-none mb-3">
                  {value}
                </span>
                <span className="font-mono text-[11px] sm:text-sm uppercase tracking-[0.15em] font-semibold">
                  {label}
                </span>
              </li>
            ))}
          </ul>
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
        </div>
      </section>
    </>
  );
}

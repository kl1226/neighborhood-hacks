import Link from "next/link";
import { notFound } from "next/navigation";
import StructuredData from "@/components/StructuredData";
import { getHackathon, hackathonSlugs } from "@/lib/hackathons";
import { createHackathonMetadata } from "@/lib/seo";
import { eventStructuredData } from "@/lib/structured-data";

export function generateStaticParams() {
  return hackathonSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hackathon = getHackathon(slug);
  if (!hackathon) return {};
  return createHackathonMetadata(hackathon);
}

export default async function HackathonLanding({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hackathon = getHackathon(slug);
  if (!hackathon) notFound();
  const base = `/hackathons/${hackathon.slug}`;

  return (
    <>
      <StructuredData data={eventStructuredData(hackathon)} />
      <section className="min-h-[82vh] flex items-center px-4 sm:px-8 pt-24 pb-16">
        <div className="max-w-5xl mx-auto w-full">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent mb-6 font-semibold">
            {hackathon.heroLabel}
          </p>
          <h1 className="font-display text-[clamp(2.8rem,9vw,8rem)] font-bold text-off-white leading-[0.88] mb-6">
            {hackathon.displayName}
          </h1>
          <p className="font-hand text-3xl text-dim mb-8 tilt-left">{hackathon.tagline}</p>
          <p className="font-mono text-sm sm:text-base text-gray leading-relaxed max-w-2xl mb-10 font-semibold">
            {hackathon.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            {hackathon.status !== "past" && (
              <a href={hackathon.devpostUrl} target="_blank" rel="noopener noreferrer" className="rough-border-accent bg-accent text-near-black font-mono text-sm uppercase tracking-[0.15em] px-8 py-4 hover:bg-off-white text-center font-semibold">
                {hackathon.devpostCtaLabel} →
              </a>
            )}
            {hackathon.status === "past" && (
              <a href={hackathon.devpostUrl} target="_blank" rel="noopener noreferrer" className="rough-border-accent bg-accent text-near-black font-mono text-sm uppercase tracking-[0.15em] px-8 py-4 hover:bg-off-white text-center font-semibold">
                VIEW DEVPOST →
              </a>
            )}
            <Link href={`${base}/challenge/`} className="rough-border font-mono text-sm uppercase tracking-[0.15em] text-off-white px-8 py-4 hover:text-accent hover:border-accent text-center font-semibold">
              SEE THE CHALLENGE
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.15em] text-dim font-semibold">
            <span>{hackathon.format}</span><span>{hackathon.locationLabel}</span><span>{hackathon.dateLabel}</span>
            {hackathon.status === "past" && <Link href={`${base}/results/`} className="text-accent underline">View 2026 results</Link>}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-8 border-t border-grid">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hackathon.stats.map((stat) => (
            <div key={stat.label} className="rough-border p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-dim mb-2">{stat.label}</p>
              <p className="font-display text-lg font-bold text-off-white">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

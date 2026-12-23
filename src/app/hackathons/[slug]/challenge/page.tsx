import { notFound } from "next/navigation";
import { getHackathon, hackathonSlugs } from "@/lib/hackathons";
import { createHackathonMetadata } from "@/lib/seo";

export function generateStaticParams() { return hackathonSlugs().map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug);
  return h ? createHackathonMetadata(h, "challenge", "Challenge") : {};
}
export default async function ChallengePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug); if (!h) notFound();
  return (
    <section className="min-h-screen px-4 sm:px-8 pt-24 pb-16">
      <div className="max-w-4xl mx-auto md:ml-24 lg:ml-40">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-6 font-semibold">{h.shortName} / CHALLENGE</p>
        <h1 className="font-display text-5xl sm:text-7xl font-bold text-off-white mb-2">THE CHALLENGE</h1>
        <p className="font-hand text-2xl text-accent mb-16 tilt-left">solve something real</p>
        <div className="paper-cut p-8 md:p-12 mb-12 text-center">
          <h2 className="font-display text-2xl font-bold text-near-black mb-4">{h.prompt.title}</h2>
          <p className="font-display text-xl font-bold text-near-black/70">{h.prompt.text}</p>
          {h.prompt.note && <p className="font-mono text-sm text-near-black/60 mt-4">{h.prompt.note}</p>}
        </div>
        {h.tracksIntro && <p className="font-mono text-sm text-gray mb-8 font-semibold">{h.tracksIntro}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {h.tracks.map((track, i) => (
            <div key={track.title} className={i % 3 === 1 ? "rough-border p-6 card-hover tilt-right" : "dashed-border p-6 card-hover"}>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] mb-2 text-gray font-semibold">TRACK_{track.num}</div>
              <h3 className="font-display font-bold mb-2 text-sm text-off-white">{track.title}</h3>
              <p className="font-mono text-sm text-dim font-semibold">{track.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

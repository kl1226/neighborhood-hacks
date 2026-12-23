import { notFound } from "next/navigation";
import StructuredData from "@/components/StructuredData";
import { getHackathon, hackathonSlugs } from "@/lib/hackathons";
import { createHackathonMetadata } from "@/lib/seo";
import { eventStructuredData } from "@/lib/structured-data";

export function generateStaticParams() { return hackathonSlugs().map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug);
  return h ? createHackathonMetadata(h, "timeline", "Timeline") : {};
}
export default async function TimelinePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug); if (!h) notFound();
  return (
    <>
      <StructuredData data={eventStructuredData(h)} />
      <section className="min-h-screen px-4 sm:px-8 pt-24 pb-16">
        <div className="max-w-4xl mx-auto md:ml-24 lg:ml-40">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-6 font-semibold">{h.shortName} / TIMELINE</p>
          <h1 className="font-display text-5xl sm:text-7xl font-bold text-off-white mb-2">TIMELINE</h1>
          <p className="font-hand text-2xl text-accent mb-16 tilt-left">the roadmap</p>
          <div className="mb-12">
            {h.timeline.map((item, index) => (
              <div key={`${item.date}-${item.title}`} className="flex gap-6 pb-10 relative">
                <div className="flex flex-col items-center">
                  <div className="font-mono text-[11px] text-accent w-10 text-center font-semibold">{String(index + 1).padStart(2, "0")}</div>
                  {index < h.timeline.length - 1 && <div className="w-px flex-1 bg-grid mt-2" />}
                </div>
                <div className={index % 2 ? "pb-2 tilt-slight" : "pb-2"}>
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-dim font-semibold">{item.date}</span>
                  <h3 className="font-display text-lg font-bold text-off-white mt-1">{item.title}</h3>
                  <p className="font-mono text-sm text-gray mt-1 font-semibold">{item.description}</p>
                  {item.link && <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 font-mono text-sm text-accent underline underline-offset-4">{item.linkLabel ?? "Open link ↗"}</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

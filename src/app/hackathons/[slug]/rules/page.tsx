import { notFound } from "next/navigation";
import { getHackathon, hackathonSlugs } from "@/lib/hackathons";
import { createHackathonMetadata } from "@/lib/seo";

export function generateStaticParams() { return hackathonSlugs().map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug);
  return h ? createHackathonMetadata(h, "rules", "Rules") : {};
}
export default async function RulesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug); if (!h) notFound();
  return (
    <section className="min-h-screen px-4 sm:px-8 pt-24 pb-16">
      <div className="max-w-3xl mx-auto md:ml-24 lg:ml-40">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-6 font-semibold">{h.shortName} / RULES</p>
        <h1 className="font-display text-5xl sm:text-7xl font-bold text-off-white mb-2">OFFICIAL RULES</h1>
        <p className="font-hand text-2xl text-accent mb-16 tilt-left">the fine print</p>
        <div className="space-y-10">
          {h.rules.map((section, i) => {
            const style = section.style ?? (i % 3 === 0 ? "plain" : i % 3 === 1 ? "paper" : "rough");
            const base = style === "paper" ? "paper-cut-sm p-6" : style === "rough" ? "rough-border p-6" : style === "dashed" ? "dashed-border p-6" : "";
            return (
              <div key={section.title} className={base}>
                <h2 className={`font-display text-2xl font-bold mb-4 ${style === "paper" ? "text-near-black" : "text-off-white"}`}>{section.title}</h2>
                {section.intro && <p className={`font-mono text-base leading-relaxed mb-4 font-semibold ${style === "paper" ? "text-near-black/80" : "text-gray"}`}>{section.intro}</p>}
                {section.bullets && <ul className={`font-mono text-base leading-relaxed font-semibold space-y-2 ${style === "paper" ? "text-near-black/80" : "text-gray"}`}>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {section.paragraphs && <div className={`font-mono text-base leading-relaxed font-semibold space-y-3 ${style === "paper" ? "text-near-black/80" : "text-gray"}`}>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

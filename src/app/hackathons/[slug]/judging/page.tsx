import { notFound } from "next/navigation";
import JudgePanel from "@/components/JudgePanel";
import { getHackathon, hackathonSlugs } from "@/lib/hackathons";
import { createHackathonMetadata } from "@/lib/seo";

export function generateStaticParams() { return hackathonSlugs().map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug);
  return h ? createHackathonMetadata(h, "judging", "Judging") : {};
}
export default async function JudgingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const h = getHackathon(slug); if (!h) notFound();
  if (slug === "2026") {
    const rounds = h.judgingRounds;
    const rubric = h.rubric;
    return (
      <section className="min-h-screen px-4 sm:px-8 pt-24 pb-16">
        <div className="max-w-4xl mx-auto md:ml-24 lg:ml-40">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-6 font-semibold">
            PAGE_005 / JUDGING
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-bold text-off-white mb-2">
            JUDGING
          </h1>
          <p className="font-hand text-2xl text-accent mb-16 tilt-left">
            fair, thorough, focused on impact
          </p>
          <p className="font-mono text-base text-gray leading-relaxed mb-12 max-w-2xl font-semibold">
            Submissions move through a three-stage process: automated screening
            checks the requirements, an initial review chooses the finalists, and
            professional judges choose the winners in the final round.
          </p>
          <div className="mb-16">
            <h2 className="font-display text-2xl font-bold text-off-white mb-6">
              REVIEW &amp; JUDGING PROCESS
            </h2>
            <div className="space-y-4">
              {rounds.map((round, i) => (
                <div
                  key={round.round}
                  className={`p-6 ${i === 0 ? "rough-border tilt-left" : i === 1 ? "rough-border" : "dashed-border"}`}
                >
                  <div className="flex items-start gap-4">
                    <span className="font-hand text-3xl text-accent">{round.round}</span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-off-white mb-1">{round.title}</h3>
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-dim mb-2 font-semibold">{round.judges}</p>
                      <p className="font-mono text-sm text-gray font-semibold">{round.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-end gap-4 mb-2">
              <h2 className="font-display text-2xl font-bold text-off-white">
                REVIEW &amp; JUDGING RUBRIC
              </h2>
            </div>
            <p className="font-hand text-accent text-lg mb-8">
              used during initial review and the final round
            </p>
            <div className="hidden sm:block">
              <div className="border-t-2 border-off-white pt-4">
                {rubric.map((row, i) => (
                  <div key={row.criterion} className={`py-4 border-b border-grid flex items-start gap-6 ${i % 2 === 0 ? "" : "tilt-slight"}`}>
                    <span className="font-mono text-[11px] text-dim w-8 shrink-0 font-semibold">{String(i + 1).padStart(2, "0")}</span>
                    <div className="flex-1">
                      <div className="font-display font-bold text-off-white text-sm">{row.criterion}</div>
                      <div className="font-mono text-sm text-gray mt-1 font-semibold">{row.what}</div>
                    </div>
                    <span className="font-mono text-sm text-accent font-bold">{row.weight}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="sm:hidden space-y-4">
              {rubric.map((row, i) => {
                const isPaper = i % 2 === 0;
                return (
                  <div key={row.criterion} className={`p-4 ${isPaper ? "paper-cut-sm" : "rough-border"}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`font-display font-bold text-sm ${isPaper ? "text-near-black" : "text-off-white"}`}>{row.criterion}</h3>
                      <span className="font-mono text-sm text-accent font-bold">{row.weight}</span>
                    </div>
                    <p className={`font-mono text-sm font-semibold ${isPaper ? "text-near-black/70" : "text-gray"}`}>{row.what}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <JudgePanel />
        </div>
      </section>
    );
  }
  return (
    <section className="min-h-screen px-4 sm:px-8 pt-24 pb-16">
      <div className="max-w-4xl mx-auto md:ml-24 lg:ml-40">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-6 font-semibold">{h.shortName} / JUDGING</p>
        <h1 className="font-display text-5xl sm:text-7xl font-bold text-off-white mb-2">JUDGING</h1>
        <p className="font-hand text-2xl text-accent mb-12 tilt-left">fair, thorough, focused on impact</p>
        <div className="mb-16 space-y-4">
          {h.judgingRounds.map((round, i) => (
            <div key={round.round} className={i === 1 ? "rough-border p-6" : "dashed-border p-6"}>
              <div className="flex items-start gap-4">
                <span className="font-hand text-3xl text-accent">{round.round}</span>
                <div><h2 className="font-display text-lg font-bold text-off-white">{round.title}</h2><p className="font-mono text-[11px] uppercase tracking-[0.15em] text-dim my-2">{round.judges}</p><p className="font-mono text-sm text-gray font-semibold">{round.description}</p></div>
              </div>
            </div>
          ))}
        </div>
        <h2 className="font-display text-2xl font-bold text-off-white mb-2">REVIEW &amp; JUDGING RUBRIC</h2>
        {h.rubricNote && <p className="font-hand text-accent text-lg mb-8">{h.rubricNote}</p>}
        <div className="border-t-2 border-off-white">
          {h.rubric.map((row, i) => (
            <div key={row.criterion} className={`py-4 border-b border-grid flex items-start gap-6 ${i % 2 ? "tilt-slight" : ""}`}>
              <span className="font-mono text-[11px] text-dim w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex-1"><div className="font-display font-bold text-off-white text-sm">{row.criterion}</div><div className="font-mono text-sm text-gray mt-1 font-semibold">{row.what}</div></div>
              <span className="font-mono text-sm text-accent font-bold">{row.weight}</span>
            </div>
          ))}
        </div>
        {h.judges.length > 0 && <JudgePanel judges={h.judges} />}
      </div>
    </section>
  );
}

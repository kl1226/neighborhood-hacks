import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { hackathons } from "@/lib/hackathons";

export const metadata = createPageMetadata({
  title: "Hackathons",
  description: "Explore current and past Neighborhood Hacks hackathons.",
  path: "/hackathons/",
});

export default function HackathonsArchive() {
  return (
    <section className="px-4 sm:px-8 pt-24 pb-16">
      <div className="max-w-5xl mx-auto lg:ml-24 xl:ml-40">
        <h1 className="font-display text-5xl sm:text-7xl font-bold text-off-white mb-12">
          HACKATHONS
        </h1>
        <div className="grid gap-6 md:grid-cols-2">
          {hackathons.map((hackathon) => {
            const isCurrent = hackathon.status === "current";
            return (
              <Link
                key={hackathon.slug}
                href={`/hackathons/${hackathon.slug}/`}
                className={`rough-border p-6 sm:p-8 card-hover flex flex-col ${
                  isCurrent ? "bg-white text-near-black" : "text-accent"
                }`}
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.15em] mb-3 font-semibold text-balance">
                  {hackathon.status} · {hackathon.dateLabel}
                </div>
                <h2 className={`font-display text-2xl font-bold text-balance mb-3 ${isCurrent ? "" : "text-off-white"}`}>
                  {hackathon.displayName}
                </h2>
                <p className={`font-hand text-lg mb-4 ${isCurrent ? "text-near-black/70" : "text-dim"}`}>
                  {hackathon.tagline}
                </p>
                <p className={`font-mono text-sm leading-relaxed font-semibold ${isCurrent ? "text-near-black/80" : "text-gray"}`}>
                  {hackathon.description}
                </p>
                <span className="mt-auto pt-6 font-mono text-xs uppercase tracking-[0.15em] font-semibold">
                  {hackathon.status === "past"
                    ? "View results & archive →"
                    : "View hackathon →"}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

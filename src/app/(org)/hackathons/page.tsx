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
    <section className="min-h-screen px-4 sm:px-8 pt-24 pb-16">
      <div className="max-w-5xl mx-auto md:ml-24 lg:ml-40">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-6 font-semibold">
          HACKATHON ARCHIVE
        </p>
        <h1 className="font-display text-5xl sm:text-7xl font-bold text-off-white mb-4">
          HACKATHONS
        </h1>
        <p className="font-hand text-2xl text-accent mb-12 tilt-left">
          different challenges, same mission
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {hackathons.map((hackathon) => (
            <Link
              key={hackathon.slug}
              href={`/hackathons/${hackathon.slug}/`}
              className="rough-border p-6 sm:p-8 card-hover"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent mb-3 font-semibold">
                {hackathon.status} · {hackathon.dateLabel}
              </div>
              <h2 className="font-display text-2xl font-bold text-off-white mb-3">
                {hackathon.displayName}
              </h2>
              <p className="font-hand text-lg text-dim mb-4">{hackathon.tagline}</p>
              <p className="font-mono text-sm text-gray leading-relaxed font-semibold">
                {hackathon.description}
              </p>
              <span className="inline-block mt-6 font-mono text-xs uppercase tracking-[0.15em] text-accent font-semibold">
                {hackathon.status === "past"
                  ? "View results & archive →"
                  : "View hackathon →"}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { notFound } from "next/navigation";
import { getHackathon } from "@/lib/hackathons";
import { createHackathonMetadata } from "@/lib/seo";
import ResultsLookup from "./results-lookup";

export function generateStaticParams() {
  return [{ slug: "2026" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = getHackathon(slug);
  if (!h || !h.hasResults) return {};
  const metadata = createHackathonMetadata(h, "results", "Feedback & Certificates");
  return { ...metadata, robots: { index: false, follow: true } };
}

export default async function ResultsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h = getHackathon(slug);
  if (!h || !h.hasResults) notFound();

  return (
    <section className="min-h-screen px-4 sm:px-8 pt-24 pb-16">
      <div className="max-w-4xl mx-auto md:ml-16 lg:ml-32">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray mb-6 font-semibold">
          {h.displayName} / YOUR RESULTS
        </p>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-off-white leading-none mb-6">
          FEEDBACK &amp;
          <br />
          CERTIFICATES
        </h1>
        <p className="font-mono text-sm sm:text-base text-gray leading-relaxed max-w-2xl mb-10 font-semibold">
          Enter the email you used on Devpost to view your project&apos;s
          initial-round feedback, finalist-round feedback where available, and
          download your participation certificate if you submitted a project.
        </p>
        <ResultsLookup />
      </div>
    </section>
  );
}

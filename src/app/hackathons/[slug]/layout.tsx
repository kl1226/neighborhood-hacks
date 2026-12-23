import { notFound } from "next/navigation";
import HackathonNavbar from "@/components/HackathonNavbar";
import Footer from "@/components/Footer";
import { getHackathon, hackathonSlugs } from "@/lib/hackathons";

export function generateStaticParams() {
  return hackathonSlugs().map((slug) => ({ slug }));
}

export default async function HackathonLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hackathon = getHackathon(slug);
  if (!hackathon) notFound();

  return (
    <>
      <HackathonNavbar hackathon={hackathon} />
      <main>{children}</main>
      <Footer />
    </>
  );
}

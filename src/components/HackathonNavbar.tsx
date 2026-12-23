"use client";

import Link from "next/link";
import { useState } from "react";
import type { Hackathon } from "@/lib/hackathons";

export default function HackathonNavbar({ hackathon }: { hackathon: Hackathon }) {
  const [isOpen, setIsOpen] = useState(false);
  const base = `/hackathons/${hackathon.slug}`;
  const links = [
    { href: `${base}/`, label: "OVERVIEW" },
    { href: `${base}/challenge/`, label: "CHALLENGE" },
    { href: `${base}/timeline/`, label: "TIMELINE" },
    { href: `${base}/judging/`, label: "JUDGING" },
    { href: `${base}/prizes/`, label: "PRIZES" },
    { href: `${base}/rules/`, label: "RULES" },
    ...(hackathon.hasResults ? [{ href: `${base}/results/`, label: "MY RESULTS" }] : []),
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-near-black/90 backdrop-blur-sm border-b border-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between h-14">
          <Link href="/" className="flex min-h-11 items-center gap-2 group">
            <span className="font-display text-lg font-bold text-off-white group-hover:text-accent">NH</span>
            <span className="font-display text-sm font-bold text-off-white hidden sm:inline">NEIGHBORHOOD HACKS</span>
          </Link>
          <div className="hidden xl:flex items-center gap-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="font-mono text-[10px] uppercase tracking-[0.15em] text-gray hover:text-accent px-2 py-1.5 font-semibold">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href={hackathon.devpostUrl} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex min-h-11 items-center font-mono text-[10px] uppercase tracking-[0.15em] text-near-black bg-accent px-3 hover:bg-off-white font-semibold">
              {hackathon.status === "past" ? "DEVPOST ↗" : `${hackathon.devpostCtaLabel} ↗`}
            </a>
            <button type="button" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="inline-flex min-h-11 items-center px-2 xl:hidden font-mono text-[10px] uppercase tracking-[0.15em] text-gray font-semibold">
              [{isOpen ? "CLOSE" : "MENU"}]
            </button>
          </div>
        </div>
      </nav>
      {isOpen && (
        <div className="fixed top-14 bottom-0 left-0 right-0 z-40 overflow-y-auto bg-near-black/98 backdrop-blur-sm xl:hidden">
          <nav className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block font-display text-2xl font-bold text-off-white hover:text-accent">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}

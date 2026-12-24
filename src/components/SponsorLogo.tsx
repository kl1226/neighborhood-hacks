"use client";

import { useState } from "react";

export default function SponsorLogo({
  src,
  name,
  tilt = "",
  logoClassName = "",
  url,
}: {
  src?: string;
  name: string;
  tilt?: string;
  logoClassName?: string;
  url?: string;
}) {
  const [failed, setFailed] = useState(!src);

  const logo = (
    <>
      {!failed && src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`${name} logo`}
          onError={() => setFailed(true)}
          className={`object-contain w-48 sm:w-56 h-16 sm:h-20 ${logoClassName}`}
        />
      ) : (
        <span className="font-mono text-sm uppercase tracking-[0.15em] text-gray border border-dashed border-grid px-4 py-3 font-semibold">
          [{name}]
        </span>
      )}
      <span className="sr-only">{name}</span>
    </>
  );

  const className = `inline-flex items-center justify-center ${tilt}`;

  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" title={name} className={className}>
      {logo}
    </a>
  ) : (
    <span title={name} className={className}>
      {logo}
    </span>
  );
}

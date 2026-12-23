import type { Metadata } from "next";
import { ORG_NAME, SITE_URL, DEFAULT_SOCIAL_IMAGE, ORG_HOME_TITLE, ORG_HOME_DESCRIPTION } from "./site";
import type { Hackathon } from "./hackathons/types";

export { SITE_URL, ORG_NAME };
export const SITE_NAME = ORG_NAME;
export const HOME_TITLE = ORG_HOME_TITLE;
export const HOME_DESCRIPTION = ORG_HOME_DESCRIPTION;

const SOCIAL_IMAGE = {
  url: `${SITE_URL}${DEFAULT_SOCIAL_IMAGE}`,
  width: 1200,
  height: 630,
  alt: "Neighborhood Hacks — Build locally, share globally",
};

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  imageAlt?: string;
};

export function canonicalUrl(path: string): string {
  if (path === "/") return `${SITE_URL}/`;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath.replace(/\/$/, "")}/`;
}

export function createPageMetadata({
  title,
  description,
  path,
  index = true,
  imageAlt,
}: PageMetadataOptions): Metadata {
  const canonical = canonicalUrl(path);
  const image = { ...SOCIAL_IMAGE, alt: imageAlt ?? SOCIAL_IMAGE.alt };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
      : { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: { type: "website", locale: "en_US", siteName: ORG_NAME, url: canonical, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function hackathonPath(slug: string, subpath = ""): string {
  const clean = subpath.replace(/^\/|\/$/g, "");
  return clean ? `/hackathons/${slug}/${clean}/` : `/hackathons/${slug}/`;
}

export function createHackathonMetadata(hackathon: Hackathon, subpath = "", titleSuffix?: string): Metadata {
  const title = titleSuffix
    ? `${titleSuffix} | ${hackathon.displayName}`
    : `${hackathon.displayName} | Neighborhood Hacks`;
  return createPageMetadata({
    title,
    description: hackathon.seoDescription,
    path: hackathonPath(hackathon.slug, subpath),
    imageAlt: `${hackathon.displayName} — ${hackathon.tagline}`,
  });
}

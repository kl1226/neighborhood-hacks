import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";
import { hackathons } from "@/lib/hackathons";

export const dynamic = "force-static";

const indexableRoutes = [
  "/",
  "/about",
  "/faq",
  "/code-of-conduct",
  "/hackathons",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = indexableRoutes.map((route) => ({ url: canonicalUrl(route) }));
  for (const hackathon of hackathons) {
    const base = `/hackathons/${hackathon.slug}`;
    routes.push({ url: canonicalUrl(base) });
    for (const subpath of ["challenge", "timeline", "judging", "prizes", "rules"]) {
      routes.push({ url: canonicalUrl(`${base}/${subpath}`) });
    }
  }
  return routes;
}

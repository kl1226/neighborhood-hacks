import { SITE_URL, ORG_NAME, CONTACT_EMAIL, DEFAULT_SOCIAL_IMAGE } from "./site";
import type { Hackathon } from "./hackathons/types";

const organizationId = `${SITE_URL}/#organization`;

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: ORG_NAME,
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/favicon.ico`,
        contentUrl: `${SITE_URL}/favicon.ico`,
        width: 1254,
        height: 1254,
        caption: ORG_NAME,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: ORG_NAME,
      description:
        "Neighborhood Hacks is a student-led organization hosting hackathons where young builders solve real community problems.",
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
  ],
};

export function eventStructuredData(hackathon: Hackathon) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${SITE_URL}/hackathons/${hackathon.slug}/#event`,
    name: hackathon.displayName,
    description: hackathon.seoDescription,
    url: `${SITE_URL}/hackathons/${hackathon.slug}/`,
    mainEntityOfPage: `${SITE_URL}/hackathons/${hackathon.slug}/`,
    sameAs: hackathon.devpostUrl,
    image: `${SITE_URL}${DEFAULT_SOCIAL_IMAGE}`,
    eventStatus: hackathon.status === "past"
      ? "https://schema.org/EventCompleted"
      : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: { "@type": "VirtualLocation", url: hackathon.devpostUrl },
    organizer: { "@id": organizationId },
    isAccessibleForFree: true,
    audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: hackathon.ageLabel },
  };
}

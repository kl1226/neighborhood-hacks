# Neighborhood Hacks Restructure Plan

## Goal
Turn Neighborhood Hacks from a single-event site into an organization site that hosts multiple hackathons.

## Confirmed decisions
- **Routing style:** path-based (not real subdomains), e.g. `/hackathons/2026/`.
- **Main org site:** full landing home + org About + org FAQ + org Code of Conduct.
- **Home:** features the current hackathon and links to its `/hackathons/<slug>/` site.
- **Past hackathons:** keep full hackathon site pages and also appear in archive.
- **Past-event CTA:** no “Register”; show “View Devpost” / “See results” as appropriate.
- **2026 content to keep:** participant count, judges, sponsors, prompt, winners, timeline, Devpost link, results page (reorganized).
- **Org-level pages:** About, FAQ, Code of Conduct stay on main site.
- **Results lookup:** keep as-is, but scoped under 2026 (`/hackathons/2026/results/`) and labeled “2026 Global Hackathon”.
- **Legacy URLs:** redirect old top-level event URLs to 2026 equivalents.

## Hackathons
### 2026 — Neighborhood Hacks 2026 Global Hackathon (past)
- Slug: `2026`
- Path: `/hackathons/2026/`
- Full existing site pages migrated under slug.
- Devpost: https://neighborhood-hacks-2026.devpost.com/
- Results: yes (`/hackathons/2026/results/`)

### 2027 — Neighborhood Hacks: Accessibility Challenge 2027 (current)
- Slug: `accessibility-2027`
- Path: `/hackathons/accessibility-2027/`
- Tagline: “Build Without Barriers”
- Status: current / opening soon
- Format: Online, Public
- Eligibility: Ages 13+ only; Students only; no companies/pro orgs; all countries/territories excluding standard exceptions
- Devpost: https://neighborhood-hacks-access-27.devpost.com/
- Prizes: $0 cash; certificates for 1st/2nd/3rd
- Tracks: Digital Accessibility; Communication & Sensory Accessibility; Independent Living & Mobility; Learning & Cognitive Accessibility; Assistive Technology
- Judges announced: Caleb Gleason (Co-Founder | Neighborhood Hacks)
- Results: none for now

## Target route map
### Org
- `/` — org landing (current hackathon feature + org intro + archive link)
- `/about/` — org about
- `/faq/` — org FAQ
- `/code-of-conduct/` — org code of conduct
- `/hackathons/` — hackathon archive/index

### Hackathon (per slug)
- `/hackathons/<slug>/` — hackathon landing/archive record
- `/hackathons/<slug>/challenge/`
- `/hackathons/<slug>/timeline/`
- `/hackathons/<slug>/judging/`
- `/hackathons/<slug>/prizes/`
- `/hackathons/<slug>/rules/`
- `/hackathons/<slug>/results/` (only when `hasResults`)

### Legacy redirects -> 2026
- `/challenge/` -> `/hackathons/2026/challenge/`
- `/timeline/` -> `/hackathons/2026/timeline/`
- `/judging/` -> `/hackathons/2026/judging/`
- `/prizes/` -> `/hackathons/2026/prizes/`
- `/rules/` -> `/hackathons/2026/rules/`
- `/register/` -> `/hackathons/2026/`
- `/results/` -> `/hackathons/2026/results/`
- `/sponsors/` -> `/hackathons/2026/prizes/`

## Data model
Create `src/lib/hackathons/`:
- `types.ts` — hackathon types
- `2026.ts` — full 2026 record (migrated from hardcoded content)
- `accessibility-2027.ts` — 2027 record
- `index.ts` — helpers (`hackathons`, `getHackathon`, `getCurrentHackathon`, `getPastHackathons`, `hackathonSlugs`)

Also:
- `src/lib/site.ts` — org-level constants/SEO defaults
- refactor `src/lib/seo.ts` and `src/lib/structured-data.ts` for org + hackathon metadata

## Layout/component approach
- `src/app/layout.tsx` becomes root HTML/body shell only.
- `src/app/(org)/layout.tsx` = org nav/footer.
- `src/app/hackathons/[slug]/layout.tsx` = hackathon nav/footer + hackathon metadata.
- Shared components made data-driven (nav/footer/sponsors/judges/prize views).
- Hackathon pages use shared view components fed by hackathon record.

## Results migration
- Move results UI/logic to 2026 hackathon path.
- Keep API/Turnstile/proof-of-work behavior unchanged.
- Label as “Neighborhood Hacks 2026 Global Hackathon”.

## SEO/sitemap
- Update sitemap to include org pages + hackathon pages.
- Org structured data = Organization/WebSite.
- Hackathon structured data = Event per hackathon.

## Implementation sequence
1. Write plan (this file).
2. Add data model + 2026/2027 records + site/seo helpers.
3. Refactor shared components to be data-driven.
4. Create org layout/pages (home, about, faq, code-of-conduct, hackathons index).
5. Create hackathon `[slug]` layout/pages and shared views.
6. Move results under 2026.
7. Add legacy redirect stubs.
8. Update sitemap/robots/metadata.
9. Build and fix.

## Notes / TBD
- 2027 registration is open. Submissions open January 14 at 11:00 PM CST and close January 19 at 9:00 AM CST. Judging begins January 19. Judging end date and winners TBD.
- 2027 team size not specified in pasted content (leave flexible/TBD).
- 2027 participant count not known; do not invent.
- 2026 winners: include if known from existing content/data; otherwise represent as TBD/available via results.
- Keep existing 2026 asset paths working.

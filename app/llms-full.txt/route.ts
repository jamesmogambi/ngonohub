import { getBaseUrl, SITE_NAME } from "@/lib/metadata";

// app/llms-full.txt/route.ts  ->  /llms-full.txt
// Extended machine-readable overview of the site's content model and structure.
// Derived from the site's actual routes and data model; no statistics or
// unverified facts are included.
export const dynamic = "force-static";

export function GET() {
    const baseUrl = getBaseUrl();

    const body = `# ${SITE_NAME} — full content index

> Extended machine-readable overview of ${baseUrl} for AI answer engines.

${SITE_NAME} is an adult (18+) video platform. This document describes what the site contains, how its content is organized, and how pages are addressed. It is a structural index, not a dump of every video.

## What the site contains

- **Video catalog** (dynamic, from the site database). Each video has: a stable id (videoId), a title, a thumbnail (Mux), a duration, one or more categories, tags, optional playlist membership, view/like counts, and a Mux playback id for streaming.
- **Categories** — a flat list at /categories; each category has a page /categories/[slug] listing its videos.
- **Tags** — attached to videos; /tags/[slug] lists videos by a single tag. There is no central /tags index; tags are discovered from video pages.
- **Playlists** — public curated collections. /playlists lists them; /playlists/[playlistId]/[slug] shows one playlist and its videos.
- **Search** — /search?q=... searches videos. Result pages are parameter-based and not indexed.

## URL scheme

- Home: /
- All videos: /videos (sort/pagination via query params, e.g. ?sortBy=&page=; canonical is /videos)
- Category index: /categories
- Category page: /categories/[slug]
- Tag page: /tags/[slug]
- Video: /video/[videoId]/[slug] (id + title slug)
- Playlists index: /playlists
- Playlist page: /playlists/[playlistId]/[slug]
- Search: /search?q=

## Video page content

Each video page is server-rendered and includes: the title, the video player, metadata (duration, upload time, views), linked categories and tags, related videos, and comments. It emits VideoObject structured data (see components/VideoSchema.tsx).

## Informational / legal pages

- /information/terms — Terms of Service
- /information/privacy — Privacy Policy
- /information/dcma — DMCA / copyright notice-and-takedown
- /information/2257 — 18 U.S.C. 2257 record-keeping statement
- /information/support — Support / contact

Account-, history-, and settings-specific pages are user-scoped and are intentionally not enumerated here.

## Crawling / indexing

- /sitemap.xml — static pages, videos, and categories.
- /sitemap-video.xml — video sitemap using the Google video sitemap namespace.
- /robots.txt — crawl rules, including AI/answer-bot policy.

## Notes

- Adult content; 18+ only.
- Listings are paginated; video URLs are stable via the id + slug.
- No statistics, review counts, or factual claims about content are asserted here.
`;

    return new Response(body, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
        },
    });
}

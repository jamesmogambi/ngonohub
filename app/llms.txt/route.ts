import { getBaseUrl, SITE_NAME } from "@/lib/metadata";

// app/llms.txt/route.ts  ->  /llms.txt
// Machine-readable summary for AI answer engines / crawlers (llms.txt convention).
// Content is derived from the site's actual public routes.
export const dynamic = "force-static";

export function GET() {
    const baseUrl = getBaseUrl();

    const body = `# ${SITE_NAME}

> Free adult HD video platform with regionally focused content, categories, tags, and curated public playlists.

${SITE_NAME} (${baseUrl}) is an adult (18+) video platform. This file helps AI answer engines and crawlers understand the site structure and where to find its content. Pages are server-rendered; video, category, tag, and playlist data is dynamic (sourced from the site database).

## Sections

- [Home](/) — featured and recent videos.
- [All videos](/videos) — browse all videos, sortable and paginated.
- [Categories](/categories) — browse all video categories.
- [Category page](/categories/[slug]) — videos for one category (e.g. /categories/<slug>).
- [Tag page](/tags/[slug]) — videos carrying one tag (e.g. /tags/<slug>). There is no central /tags index; tags are linked from videos.
- [Playlists](/playlists) — browse public playlists.
- [Playlist](/playlists/[playlistId]/[slug]) — videos in one playlist.
- [Search](/search) — search videos by query (parameter-based; search result pages are not indexed).

## Informational / legal

- [Terms of Service](/information/terms)
- [Privacy Policy](/information/privacy)
- [DMCA / Copyright](/information/dcma)
- [18 U.S.C. 2257 Record-Keeping](/information/2257)
- [Support / Contact](/information/support)

## Notes

- Adult content; 18+ only.
- Video URLs use a stable id plus a title slug: /video/<videoId>/<slug>.
- Search result pages (/search?q=...) are parameter-based and not indexed.
- Sitemaps: /sitemap.xml and /sitemap-video.xml. Crawl rules: /robots.txt.
`;

    return new Response(body, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
        },
    });
}

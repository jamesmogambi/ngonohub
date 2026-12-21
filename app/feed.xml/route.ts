import { NextResponse } from "next/server";
import { VideoService } from "@/lib/video-service";
import { getBaseUrl, SITE_NAME } from "@/lib/metadata";
import { formatVideoSlug, safeDateISO } from "@/lib/utils";

// app/feed.xml/route.ts  ->  /feed.xml
// RSS 2.0 feed of the latest ready videos.
// NOTE: the site has no separate guides/blog content yet, so this feed currently
// surfaces the latest videos. When a guides/blog section exists, switch the item
// source to those posts (same schema).

function escapeXml(unsafe: string): string {
    if (!unsafe) return "";
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

export async function GET() {
    const baseUrl = getBaseUrl();

    let items = "";
    try {
        const videos = await VideoService.getAllVideosForSitemap();
        const latest = (videos ?? []).slice(0, 50);

        items = latest
            .map((video) => {
                const slug = formatVideoSlug(video.title);
                const link = `${baseUrl}/video/${video.videoId}/${slug}`;
                const pubIso =
                    safeDateISO(video.updatedAt || video.createdAt) || new Date().toISOString();
                const pubDate = new Date(pubIso).toUTCString();
                const description = `Watch ${video.title} on ${SITE_NAME}.`;

                return `    <item>
      <title>${escapeXml(video.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(description)}</description>
      <pubDate>${pubDate}</pubDate>
    </item>`;
            })
            .join("\n");
    } catch (error) {
        console.error("Error generating feed:", error);
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>${escapeXml(`Free adult videos on ${SITE_NAME}`)}</description>
    <language>en</language>
    <atom:link href="${escapeXml(`${baseUrl}/feed.xml`)}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

    return new NextResponse(xml, {
        headers: {
            "Content-Type": "application/rss+xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
        },
    });
}

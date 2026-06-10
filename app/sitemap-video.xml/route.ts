import {VideoService} from "@/lib/video-service";
import {NextResponse} from "next/server";

export const revalidate = 86400; // 24 hours

export async function GET() {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://kenyantapes.com";

    try {
        const videos = await VideoService.getAllVideosForSitemap();

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${videos
            .map((video) => {
                // Standardize dates
                const publishDate = new Date(video.updatedAt || video.createdAt).toISOString();

                // Create slug (same as in app/sitemap.ts)
                const slug = encodeURIComponent(video.title);
                const videoUrl = `${baseUrl}/video/${video.videoId}/${slug}`;

                // Mux playback URL (or player URL)
                const playerUrl = `https://stream.mux.com/${video.muxPlaybackId}.m3u8`;

                return `  <url>
    <loc>${videoUrl}</loc>
    <video:video>
      <video:thumbnail_loc>${video.thumbnail}</video:thumbnail_loc>
      <video:title>${escapeXml(video.title)}</video:title>
      <video:description>${escapeXml(`Watch ${video.title} on Kenyan Tapes. High-quality local adult content.`)}</video:description>
      <video:player_loc>${playerUrl}</video:player_loc>
      <video:duration>${Math.floor(video.muxDuration || 0)}</video:duration>
      <video:publication_date>${publishDate}</video:publication_date>
      <video:family_friendly>no</video:family_friendly>
    </video:video>
  </url>`;
            })
            .join("\n")}
</urlset>`;

        return new NextResponse(sitemap, {
            headers: {
                "Content-Type": "application/xml",
                "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
            },
        });
    } catch (error) {
        console.error("Error generating video sitemap:", error);
        return new NextResponse("Error generating video sitemap", {status: 500});
    }
}

function escapeXml(unsafe: string) {
    return unsafe.replace(/[<>&"']/g, (c) => {
        switch (c) {
            case "<":
                return "&lt;";
            case ">":
                return "&gt;";
            case "&":
                return "&amp;";
            case "\"":
                return "&quot;";
            case "'":
                return "&apos;";
            default:
                return c;
        }
    });
}

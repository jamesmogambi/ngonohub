// app/sitemap-video.xml/route.ts
import { VideoService } from "@/lib/video-service";
import { NextResponse } from "next/server";

export const revalidate = 86400; // 24 hours

export async function GET(request: Request) {
    const url = new URL(request.url);
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || url.host;
    const proto = request.headers.get("x-forwarded-proto") || url.protocol.replace(/:$/, "");
    const baseUrl = `${proto}://${host}`;
    try {
        const videos = await VideoService.getAllVideosForSitemap();

        if (!videos || videos.length === 0) {
            return new NextResponse(
                `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
</urlset>`,
                {
                    headers: {
                        "Content-Type": "application/xml",
                        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
                    },
                },
            );
        }

        const validVideos = videos.filter((v) => v.videoId && v.title);

        if (validVideos.length === 0) {
            return new NextResponse(
                `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
</urlset>`,
                {
                    headers: {
                        "Content-Type": "application/xml",
                        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
                    },
                },
            );
        }

        const urlElements = validVideos
            .map((video) => {
                try {
                    const publishDate = safeDateISO(video.updatedAt || video.createdAt || new Date());
                    const durationInSeconds = Math.floor(video.muxDuration || 0);
                    const slug = encodeURIComponent(video.title);
                    const videoUrl = `${baseUrl}/video/${video.videoId}/${slug}`;
                    const thumbnailUrl = video.muxPlaybackId
                        ? `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?width=640&height=360&fit_mode=smartcrop`
                        : `${baseUrl}/images/placeholder.jpg`;
                    const playerUrl = video.muxPlaybackId
                        ? `https://stream.mux.com/${video.muxPlaybackId}.m3u8`
                        : "";

                    const description = `Watch ${video.title} - Exclusive Kenyan adult content on Kenya Desires XXX.`;

                    return `  <url>
    <loc>${escapeXml(videoUrl)}</loc>
    <video:video>
      <video:thumbnail_loc>${escapeXml(thumbnailUrl)}</video:thumbnail_loc>
      <video:title>${escapeXml(video.title)}</video:title>
      <video:description>${escapeXml(description)}</video:description>
      ${playerUrl ? `<video:player_loc allow_autoplay="true">${escapeXml(playerUrl)}</video:player_loc>` : ""}
      ${durationInSeconds > 0 ? `<video:duration>${durationInSeconds}</video:duration>` : ""}
      <video:publication_date>${publishDate}</video:publication_date>
      <video:family_friendly>no</video:family_friendly>
      <video:requires_subscription>no</video:requires_subscription>
      <video:tag>Kenyan adult videos</video:tag>
      <video:tag>Kenya XXX</video:tag>
      <video:uploader>Kenya Desires XXX</video:uploader>
      <video:live>no</video:live>
    </video:video>
  </url>`;
                } catch (err) {
                    console.error("Error processing video:", video.videoId, err);
                    return null;
                }
            })
            .filter(Boolean)
            .join("\n");

        return new NextResponse(
            `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urlElements}
</urlset>`,
            {
                headers: {
                    "Content-Type": "application/xml",
                    "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
                },
            },
        );
    } catch (error) {
        console.error("Error generating video sitemap:", error);
        return new NextResponse("Error generating video sitemap", {
            status: 500,
            headers: {
                "Content-Type": "text/plain",
            },
        });
    }
}

function escapeXml(unsafe: string): string {
    if (!unsafe) return "";
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function safeDateISO(date: any): string {
    if (!date) return new Date().toISOString();
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date().toISOString();
    return d.toISOString();
}

// app/sitemap-video.xml/route.ts
import { VideoService } from "@/lib/video-service";
import { NextResponse } from "next/server";

export const revalidate = 86400; // 24 hours

export async function GET() {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://xxx.kenyadesires.com";

    try {
        const videos = await VideoService.getAllVideosForSitemap();

        if (!videos || videos.length === 0) {
            return new NextResponse(generateEmptySitemap(), {
                headers: {
                    "Content-Type": "application/xml",
                    "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
                },
            });
        }

        const sitemap = generateSitemap(videos, baseUrl);

        return new NextResponse(sitemap, {
            headers: {
                "Content-Type": "application/xml",
                "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
            },
        });
    } catch (error) {
        console.error("Error generating video sitemap:", error);
        return new NextResponse("Error generating video sitemap. Please check server logs.", {
            status: 500,
            headers: {
                "Content-Type": "text/plain",
            },
        });
    }
}

function generateEmptySitemap(): string {
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
</urlset>`;
}

function generateSitemap(videos: any[], baseUrl: string): string {
    const validVideos = videos.filter((v) => v.videoId && v.title);

    if (validVideos.length === 0) {
        return generateEmptySitemap();
    }

    const urlElements = validVideos
        .map((video) => {
            try {
                const publishDate = new Date(
                    video.updatedAt || video.createdAt || new Date(),
                ).toISOString();
                const durationInSeconds = Math.floor(video.muxDuration || 0);
                const slug = encodeURIComponent(video.title);
                const videoUrl = `${baseUrl}/video/${video.videoId}/${slug}`;
                const thumbnailUrl = video.muxPlaybackId
                    ? `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?width=640&height=360&fit_mode=smartcrop`
                    : `${baseUrl}/images/placeholder.jpg`;
                const playerUrl = video.muxPlaybackId
                    ? `https://stream.mux.com/${video.muxPlaybackId}.m3u8`
                    : "";

                const description = video.description
                    ? video.description
                    : `Watch ${video.title} - Exclusive Kenyan adult content on Kenya Desires XXX.`;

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
      <video:rating>R</video:rating>
      <video:price_type>free</video:price_type>
      <!-- Africa -->
      <video:restriction relationship="allow">KE</video:restriction>
      <video:restriction relationship="allow">TZ</video:restriction>
      <video:restriction relationship="allow">UG</video:restriction>
      <video:restriction relationship="allow">RW</video:restriction>
      <video:restriction relationship="allow">ET</video:restriction>
      <video:restriction relationship="allow">SO</video:restriction>
      <video:restriction relationship="allow">DJ</video:restriction>
      <video:restriction relationship="allow">ER</video:restriction>
      <video:restriction relationship="allow">SD</video:restriction>
      <video:restriction relationship="allow">SS</video:restriction>
      <video:restriction relationship="allow">ZA</video:restriction> <!-- South Africa -->
      <video:restriction relationship="allow">NG</video:restriction> <!-- Nigeria -->
      <video:restriction relationship="allow">GH</video:restriction> <!-- Ghana -->
      <video:restriction relationship="allow">EG</video:restriction> <!-- Egypt -->
      <video:restriction relationship="allow">MA</video:restriction> <!-- Morocco -->
      <!-- South America -->
      <video:restriction relationship="allow">BR</video:restriction> <!-- Brazil -->
      <video:restriction relationship="allow">AR</video:restriction> <!-- Argentina -->
      <video:restriction relationship="allow">CL</video:restriction> <!-- Chile -->
      <video:restriction relationship="allow">CO</video:restriction> <!-- Colombia -->
      <video:restriction relationship="allow">PE</video:restriction> <!-- Peru -->
      <!-- North America -->
      <video:restriction relationship="allow">US</video:restriction> <!-- United States -->
      <video:restriction relationship="allow">CA</video:restriction> <!-- Canada -->
      <video:restriction relationship="allow">MX</video:restriction> <!-- Mexico -->
      <!-- Europe -->
      <video:restriction relationship="allow">GB</video:restriction> <!-- United Kingdom -->
      <video:restriction relationship="allow">DE</video:restriction> <!-- Germany -->
      <video:restriction relationship="allow">FR</video:restriction> <!-- France -->
      <video:restriction relationship="allow">ES</video:restriction> <!-- Spain -->
      <video:restriction relationship="allow">IT</video:restriction> <!-- Italy -->
      <video:restriction relationship="allow">PT</video:restriction> <!-- Portugal -->
      <video:restriction relationship="allow">NL</video:restriction> <!-- Netherlands -->
      <!-- Asia & Oceania -->
      <video:restriction relationship="allow">AU</video:restriction> <!-- Australia -->
      <video:restriction relationship="allow">NZ</video:restriction> <!-- New Zealand -->
      <video:restriction relationship="allow">JP</video:restriction> <!-- Japan -->
      <video:restriction relationship="allow">IN</video:restriction> <!-- India -->
    </video:video>
  </url>`;
            } catch (err) {
                console.error("Error processing video:", video.videoId, err);
                return null;
            }
        })
        .filter(Boolean)
        .join("\n");

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urlElements}
</urlset>`;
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

import { Video } from "@/types/video";
import { safeDateISO, formatVideoSlug } from "@/lib/utils";
import { getBaseUrl } from "@/lib/metadata";

export default function VideoSchema({ video }: { video: Video }) {
    const baseUrl = getBaseUrl();

    const uploadDate = safeDateISO(video.updatedAt || video.createdAt) || new Date().toISOString();

    // Create slug (matching the canonical page URL used by links)
    const slug = formatVideoSlug(video.title);
    const videoUrl = `${baseUrl}/video/${video.videoId}/${slug}`;

    // Mux playback URL
    const contentUrl = `https://stream.mux.com/${video.muxPlaybackId}.m3u8`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: video.title,
        description: `Watch ${video.title} on Ngonohub. High-quality local adult content.`,
        thumbnailUrl: [video.thumbnail],
        uploadDate: uploadDate,
        duration: video.muxDuration
            ? `PT${Math.floor(video.muxDuration / 60)}M${Math.floor(video.muxDuration % 60)}S`
            : undefined,
        contentUrl: contentUrl,
        embedUrl: `https://stream.mux.com/${video.muxPlaybackId}`,
        interactionStatistic: {
            "@type": "InteractionCounter",
            interactionType: { "@type": "WatchAction" },
            userInteractionCount: video.views,
        },
        regionsAllowed: "KE,US,GB,CA,AU", // Example regions, could be expanded or omitted
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}

import React from "react";
import VideoPlayer from "../../VideoPlayer";
import Comments from "../../Comments";
import RelatedVideos from "../../RelatedVideos";
import VideoSchema from "@/components/VideoSchema";
// import { getRelatedVideos, getVideoById } from "@/actions/video";
import type { Metadata, ResolvingMetadata } from "next";
import { formatMetaDataTitle } from "@/lib/utils";
import { notFound } from "next/navigation";
import { getRelatedVideos, getVideoById } from "@/server-actions/video.action";
import { Video } from "@/types/video";
import { getBaseUrl, SITE_NAME } from "@/lib/metadata";

type Props = {
    params: Promise<{ slug: string; videoId: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { videoId, slug } = await params;
    const video = await getVideoById(videoId);

    if (!video) {
        return {
            title: `Video Not Found | ${SITE_NAME}`,
        };
    }

    const baseUrl = getBaseUrl();
    const canonicalUrl = `${baseUrl}/video/${video.videoId}/${slug}`;
    const categoryList = (video.categories || []).join(", ");
    const tagList = (video.tags || []).join(", ");
    const keywordSet = new Set<string>([
        ...(video.tags || []),
        ...(video.categories || []),
        "free porn",
        "xxx videos",
        "HD porn",
    ]);
    const keywords = Array.from(keywordSet);

    const ogImageUrl = video.thumbnail
        ? video.thumbnail
        : video.muxPlaybackId
            ? `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?width=1200&height=630&fit_mode=smartcrop`
            : `${baseUrl}/og-default.jpg`;

    return {
        title: `${formatMetaDataTitle(video.title)} | ${SITE_NAME}`,
        description: `Watch ${formatMetaDataTitle(video.title)} on ${SITE_NAME}. ${categoryList ? `Category: ${categoryList}. ` : ""}High-quality local adult content and home-made tapes in HD. ${video.views ? `Over ${video.views} views.` : ""}`,
        keywords,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: formatMetaDataTitle(video.title),
            description: `Watch ${formatMetaDataTitle(video.title)} on ${SITE_NAME}. ${tagList ? `Tags: ${tagList}. ` : ""}Free HD local adult content.`,
            url: canonicalUrl,
            siteName: SITE_NAME,
            type: "video.movie",
            images: [
                {
                    url: ogImageUrl,
                    width: 1200,
                    height: 630,
                    alt: formatMetaDataTitle(video.title),
                },
            ],
            videos: [
                {
                    url: canonicalUrl,
                    type: "video/mp4",
                    width: 1280,
                    height: 720,
                },
            ],
            releaseDate: video.createdAt || undefined,
        },
        twitter: {
            card: "summary_large_image",
            title: formatMetaDataTitle(video.title),
            description: `Watch ${formatMetaDataTitle(video.title)} on ${SITE_NAME}.`,
            images: [ogImageUrl],
            creator: "@" + SITE_NAME,
        },
        robots: {
            index: true,
            follow: true,
            "max-snippet": 50,
            "max-image-preview": "large",
            "max-video-preview": -1,
        },
    };
}

// ✅ FIXED: params is now typed as Promise
interface PageProps {
    params: Promise<{ slug: string; videoId: string }>;
}

const VideoPage = async ({ params }: PageProps) => {
    // ✅ Await params first
    const { videoId, slug } = await params;

    // Fetch video by id
    const video: Video | null = await getVideoById(videoId);

    if (!video) {
        return notFound();
    }

    // Get related videos
    const relatedVideos: Video[] = await getRelatedVideos(video?.videoId);

    return (
        <div className="text-3xl">
            <VideoSchema video={video} />
            <VideoPlayer video={video} />
            {/* <h1 className="text-2xl md:text-3xl font-black text-primary mb-4">
                {video.title}
            </h1> */}
            <RelatedVideos className="mb-4" videos={relatedVideos} />
            <div className="my-8">
                <Comments videoId={video.videoId} comments={video?.comments} />
            </div>
        </div>
    );
};

export default VideoPage;
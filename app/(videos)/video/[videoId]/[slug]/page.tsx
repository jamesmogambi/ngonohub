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

type Props = {
    params: Promise<{ slug: string; videoId: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { videoId } = await params;
    const video = await getVideoById(videoId);

    if (!video) {
        return {
            title: "Video Not Found - Kenyan Tapes",
        };
    }

    return {
        title: video.title,
        description: `Watch ${video.title} on Kenyan Tapes. The best local Kenyan adult content and home-made tapes.`,
        openGraph: {
            title: video.title,
            description: `Watch ${video.title} on Kenyan Tapes.`,
            images: [video.thumbnail],
            type: "video.other",
        },
        twitter: {
            card: "summary_large_image",
            title: video.title,
            description: `Watch ${video.title} on Kenyan Tapes.`,
            images: [video.thumbnail],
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

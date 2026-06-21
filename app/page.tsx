import VideoListDefault from "@/components/VideoListDefault";
import VideoListSkeleton from "@/components/VideoListSkeleton";
import { getFeaturedVideos, getReadyVideos } from "@/server-actions/video.action";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "Kenyan Tapes - New Kenyan Porn Videos and Best Local Content",
    description: "Watch the latest Kenyan porn video, local content and best videos from Kenya.",
};

export default function Home() {
    return (
        <div>
            <main className="min-screen">
                <Suspense fallback={<VideoListSkeleton />}>
                    <FeaturedList />
                </Suspense>
                <Suspense fallback={<VideoListSkeleton />}>
                    <RecentList />
                </Suspense>
            </main>
        </div>
    );
}

async function FeaturedList() {
    const videos = await getFeaturedVideos(20);
    return <VideoListDefault videos={videos} title="Featured Videos" />;
}

async function RecentList() {
    const videos = await getReadyVideos(20);
    return <VideoListDefault videos={videos} title="Recent Videos" />;
}

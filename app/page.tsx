import VideoListDefault from "@/components/VideoListDefault";
import {
    getFeaturedVideos,
    getReadyVideos,
} from "@/server-actions/video.action";
import {Metadata} from "next";

export default async function Home() {
    async function FeaturedVideos() {
        const videos = await getFeaturedVideos(40);
        return <VideoListDefault videos={videos} title="Featured Videos"/>;
    }

    async function RecentVideos() {
        const videos = await getReadyVideos(40);
        return <VideoListDefault videos={videos} title="Recent Videos"/>;
    }

    return (
        <div className="">
            <main className="min-screen">
                <FeaturedVideos/>
                <RecentVideos/>
            </main>
        </div>
    );
}

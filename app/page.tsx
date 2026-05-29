import VideoListDefault from "@/components/VideoListDefault";
import {
  getFeaturedVideos,
  getReadyVideos,
} from "@/server-actions/video.action";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kenyan Tapes - New Kenyan Porn Videos and Best Local Content",
  description: "Watch the latest Kenyan porn video, local content and best videos from Kenya.",
};

export default async function Home() {
  async function FeaturedVideos() {
    const videos = await getFeaturedVideos(40);
    return <VideoListDefault videos={videos} title="Featured Videos" />;
  }

  async function RecentVideos() {
    const videos = await getReadyVideos(40);
    return <VideoListDefault videos={videos} title="Recent Videos" />;
  }

  return (
    <div className="">
      <main className="min-screen">
        <FeaturedVideos />
        <RecentVideos />
      </main>
    </div>
  );
}

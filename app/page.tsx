import VideoListDefault from "@/components/VideoListDefault";
import VideoListSkeleton from "@/components/VideoListSkeleton";
import { getFeaturedVideos, getReadyVideos } from "@/server-actions/video.action";
import { Metadata } from "next";
import { Suspense } from "react";
import { Flame, Clock, TrendingUp, Sparkles } from "lucide-react";
import { getAllKeywords, getGlobalDescription, getGlobalOgDescription } from "@/lib/metadata";

export const metadata: Metadata = {
    title: "NgonoHub - Best Free Porn Videos & Local XXX Content",
    description: getGlobalDescription(),
    keywords: getAllKeywords(),
    openGraph: {
        title: "NgonoHub - Free Porn Videos & Local XXX Content",
        description: getGlobalOgDescription(),
        url: "https://ngonohub.2bd.net",
        siteName: "NgonoHub",
        images: [
            {
                url: "/opengraph-image.jpg",
                width: 1200,
                height: 630,
                alt: "NgonoHub - Free Porn Videos & Local XXX Content",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "NgonoHub - Free Porn Videos & Local XXX Content",
        description: getGlobalOgDescription(),
        images: ["/opengraph-image.jpg"],
        creator: "@NgonoHub",
    },
};

export default function Home() {
    return (
        <div className="space-y-8">
            <h1 className="text-2xl md:text-3xl font-black text-primary tracking-tight">
                NgonoHub - Best Free HD Porn Videos & Local XXX Content From Kenya
            </h1>
            <p className="text-gray-300 text-sm md:text-base max-w-2xl">
                Discover the best Kenyan Porn videos, exclusive local content, and premium XXX videos
                from across Africa. Updated daily with fresh content.
            </p>

            <main className="min-screen space-y-12">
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
    const videos = await getFeaturedVideos(25);
    return (
        <VideoListDefault
            path="/videos?sortBy=popularity"
            videos={videos}
            title="🔥 Free Porn Videos"
        />
    );
}

async function RecentList() {
    const videos = await getReadyVideos(25);
    return (
        <VideoListDefault
            path="/videos?sortBy=createdAt"
            videos={videos}
            title="📹 Latest Kenyan XXX Videos"
        />
    );
}

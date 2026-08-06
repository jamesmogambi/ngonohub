import VideoListDefault from "@/components/VideoListDefault";
import VideoListSkeleton from "@/components/VideoListSkeleton";
import { getFeaturedVideos, getReadyVideos } from "@/server-actions/video.action";
import { Metadata } from "next";
import { Suspense } from "react";
import { Flame, Clock, TrendingUp, Sparkles } from "lucide-react";
import { getAllKeywords, getGlobalDescription, getGlobalOgDescription } from "@/lib/metadata";

export const metadata: Metadata = {
    title: "Kenya Desires XXX - Best Free Porn Videos & Local XXX Content",
    description: getGlobalDescription(),
    keywords: getAllKeywords(),
    openGraph: {
        title: "Kenya Desires XXX - Free Porn Videos & Local XXX Content",
        description: getGlobalOgDescription(),
        url: "https://xxx.kenyadesires.com",
        siteName: "Kenya Desires XXX",
        images: [
            {
                url: "/opengraph-image.jpg",
                width: 1200,
                height: 630,
                alt: "Kenya Desires XXX - Free Porn Videos & Local XXX Content",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Kenya Desires XXX - Free Porn Videos & Local XXX Content",
        description: getGlobalOgDescription(),
        images: ["/opengraph-image.jpg"],
        creator: "@kenyadesires",
    },
};

export default function Home() {
    return (
        <div className="space-y-8">
            {/* Hero Section - Brand Welcome */}
            {/* <div className="relative overflow-hidden rounded-xl bg-linear-to-r from-primary/20 via-purple-900/30 to-primary/20 p-8 border border-primary/20">
                <div className="relative z-10">
                    <h1 className="text-2xl md:text-3xl font-medium text-white mb-2">
                        Welcome to <span className="text-primary">Kenya Desires XXX</span>
                    </h1>
                    <p className="text-gray-300 text-sm md:text-base max-w-2xl">
                        Discover the best Kenyan Porn videos, exclusive local content, and premium
                        XXX videos from across Africa. Updated daily with fresh content.
                    </p>
                    <div className="flex gap-4 mt-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                            <Sparkles className="h-3 w-3 text-primary" />
                            HD Quality
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-primary" />
                            Daily Updates
                        </span>
                        <span className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3 text-primary" />
                            Trending Now
                        </span>
                    </div>
                </div>
            </div> */}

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

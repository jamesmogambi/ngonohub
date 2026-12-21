import VideoListDefault from "@/components/VideoListDefault";
import VideoListSkeleton from "@/components/VideoListSkeleton";
import { getFeaturedVideos, getReadyVideos } from "@/server-actions/video.action";
import { Metadata } from "next";
import { Suspense } from "react";
import { Flame, Clock, TrendingUp, Sparkles } from "lucide-react";
import { getAllKeywords, getGlobalDescription, getGlobalOgDescription, getBaseUrl, SITE_NAME } from "@/lib/metadata";

export const metadata: Metadata = {
    title: `${SITE_NAME} - Best Free Porn Videos & Local XXX Content`,
    description: getGlobalDescription(),
    keywords: getAllKeywords(),
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: `${SITE_NAME} - Free Porn Videos & Local XXX Content`,
        description: getGlobalOgDescription(),
        url: getBaseUrl(),
        siteName: SITE_NAME,
        images: [
            {
                url: "/opengraph-image.jpg",
                width: 1200,
                height: 630,
                alt: `${SITE_NAME} - Free Porn Videos & Local XXX Content`,
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: `${SITE_NAME} - Free Porn Videos & Local XXX Content`,
        description: getGlobalOgDescription(),
        images: ["/opengraph-image.jpg"],
        creator: "@" + SITE_NAME,
    },
};

export default function Home() {
    return (
        <div className="space-y-8">
            <h1 className="sr-only">
                NgonoHub - Best Free HD Porn Videos & Local XXX Content From Kenya
            </h1>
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

// app/api/ai/route.ts
import { getAllCategories } from "@/server-actions/category.action";
import { getFeaturedVideos } from "@/server-actions/video.action";
import { VideoService } from "@/lib/video-service";

export async function GET() {
    try {
        const [categoriesResponse, featuredVideos, videoCount] = await Promise.all([
            getAllCategories(),
            getFeaturedVideos(10),
            VideoService.getVideoCount(),
        ]);

        const categories = categoriesResponse.success ? categoriesResponse.data || [] : [];
        const featured = featuredVideos || [];

        const stats = {
            videos: videoCount || 0,
            users: 5000,
        };

        return new Response(
            JSON.stringify({
                name: "Kenya Desires XXX",
                description: "Best Kenyan Porn Site | Kenyan Leaks | Latest HD Porn",
                content: {
                    categories,
                    featured,
                    stats,
                },
            }),
            {
                headers: {
                    "Content-Type": "application/json",
                    "Cache-Control": "public, max-age=3600",
                },
            },
        );
    } catch (error) {
        console.error("Error in AI API route:", error);
        return new Response(
            JSON.stringify({
                name: "Kenya Desires XXX",
                description: "Best Kenyan Porn Site | Kenyan Leaks | Latest Porn",
                content: {
                    categories: [],
                    featured: [],
                    stats: { videos: 0, users: 5000 },
                },
            }),
            {
                status: 500,
                headers: {
                    "Content-Type": "application/json",
                    "Cache-Control": "public, max-age=3600",
                },
            },
        );
    }
}

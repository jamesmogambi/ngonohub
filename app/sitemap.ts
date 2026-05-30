export const revalidate = 86400; // regenerate once per day
import {MetadataRoute} from "next";
import {convertToHyphenated} from "@/lib/utils";
import {VideoService} from "@/lib/video-service";
import {getAllCategories} from "@/server-actions/category.action";


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl =
        process.env.NODE_ENV === "development"
            ? "http://localhost:3000"
            : process.env.NEXT_PUBLIC_BASE_URL || "https://kenyantapes.com";

    // Fetch all videos from Firestore
    const videos = await VideoService.getAllVideosForSitemap();

    // Static URLs
    const staticUrls: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 1,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.3,
        },
        {
            url: `${baseUrl}/2257`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}/dmca`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}/terms`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}/privacy`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.1,
        },
    ];

    // Video URLs - properly sanitized
    const videoUrls: MetadataRoute.Sitemap = videos.map((video: any) => {
        // Create a URL-safe slug from the title
        const slug = encodeURIComponent(video.title);

        return {
            url: `${baseUrl}/video/${video.videoId}/${slug}`,
            lastModified: new Date(video.updatedAt || video.createdAt),
            changeFrequency: "daily",
            priority: 0.8,
        };
    });

    // Fetch all categories from Firestore
    const categoriesRes = await getAllCategories();
    const categories = categoriesRes.success ? (categoriesRes.data || []) : [];

    // Category URLs - Main category pages
    const categoryUrls: MetadataRoute.Sitemap = (Array.isArray(categories) ? categories : [categories]).map(
        (category: any) => {
            // Create a URL-safe slug from the category name
            const categorySlug = encodeURIComponent(
                convertToHyphenated(category.name),
            );

            return {
                url: `${baseUrl}/categories/${categorySlug}`,
                lastModified: new Date(category.updatedAt || category.createdAt),
                changeFrequency: "weekly",
                priority: 0.7,
            };
        },
    );

    return [
        ...staticUrls,
        ...videoUrls,
        ...categoryUrls,
        // ...categoryPaginatedUrls,
    ];
}

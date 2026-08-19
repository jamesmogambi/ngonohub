// server-actions/video.action.ts
"use server";

import { PaginatedPageResult, VideoService } from "@/lib/video-service";
import { Video } from "@/types/video";
import { revalidateTag } from "next/cache";
import { unstable_cache } from "next/cache";

// ==========================================
// HIGH-TRAFFIC READ OPERATIONS - Cache these
// ==========================================

// Get featured videos (most viewed) - Homepage hero section
export const getFeaturedVideos = unstable_cache(
    async (limit = 10) => {
        return await VideoService.getFeaturedVideos(limit);
    },
    ["featured-videos"],
    { revalidate: 604800 }, // 7 days
);

// Get popular videos (most liked) - Often on homepage/sidebar
export const getPopularVideos = unstable_cache(
    async (limit = 10) => {
        return await VideoService.getPopularVideos(limit);
    },
    ["popular-videos"],
    { revalidate: 604800 }, // 7 days
);

// Get ready videos (recently processed) - Homepage "New" section
export const getReadyVideos = unstable_cache(
    async (limit = 50) => {
        return await VideoService.getReadyVideos(limit);
    },
    ["ready-videos"],
    { revalidate: 604800 }, // 7 days
);

// Get single video - Video detail pages
export const getVideoById = unstable_cache(
    async (videoId: string) => {
        return await VideoService.findByVideoId(videoId);
    },
    ["video-by-id"],
    { revalidate: 604800 }, // 7 days
);

// Get related videos - Video detail pages
export const getRelatedVideos = unstable_cache(
    async (currentVideoId: string, limit = 20) => {
        return await VideoService.getRelatedVideos(currentVideoId, limit);
    },
    ["related-videos"],
    { revalidate: 604800 }, // 7 days
);

// ==========================================
// PAGINATED/CATEGORY - 7 day cache
// ==========================================

// Get videos by category with pagination
export const getVideosByCategory = unstable_cache(
    async (params: {
        category: string;
        page?: number;
        pageSize?: number;
        sortBy?:
            | "createdAt"
            | "views"
            | "likes"
            | "title"
            | "muxDuration"
            | "commentCount"
            | "rating"
            | "popularity";
        sortOrder?: "asc" | "desc";
    }) => {
        return await VideoService.getVideosByCategory(params);
    },
    ["videos-by-category"],
    { revalidate: 604800 }, // 7 days
);

// Get all videos with pagination
export const getVideos = unstable_cache(
    async (params: {
        page?: number;
        pageSize?: number;
        sortBy?:
            | "createdAt"
            | "views"
            | "likes"
            | "title"
            | "muxDuration"
            | "commentCount"
            | "rating"
            | "popularity";
        sortOrder?: "asc" | "desc";
    }) => {
        return await VideoService.getVideos({ params: params });
    },
    ["all-videos"],
    { revalidate: 604800 }, // 7 days
);

// Get all videos (no pagination)
export const getAllVideos = unstable_cache(
    async (limit = 50) => {
        return await VideoService.getAllVideos(limit);
    },
    ["all-videos-no-pagination"],
    { revalidate: 604800 }, // 7 days
);

// ==========================================
// DYNAMIC/SEARCH - 7 day cache
// ==========================================

// Search videos
export const searchVideos = unstable_cache(
    async (searchTerm: string, limit = 20) => {
        if (!searchTerm || searchTerm.trim() === "") {
            return [];
        }
        return await VideoService.searchVideos(searchTerm, limit);
    },
    ["video-search"],
    { revalidate: 604800, tags: ["video-search"] }, // 7 days
);

// Search with pagination
export const searchVideosByPage = unstable_cache(
    async (searchTerm: string, page = 1, pageSize = 20) => {
        if (!searchTerm || searchTerm.trim() === "") {
            return {
                data: [],
                total: 0,
                totalPages: 0,
                currentPage: 1,
                pageSize,
                hasNext: false,
                hasPrev: false,
            };
        }
        return await VideoService.searchVideosByPage(searchTerm, page, pageSize);
    },
    ["video-search-paginated"],
    { revalidate: 604800, tags: ["video-search-paginated"] }, // 7 days
);

// Advanced search
export const advancedSearchByPage = unstable_cache(
    async (params: {
        query: string;
        category?: string;
        pornstar?: string;
        sortBy?:
            | "relevance"
            | "views"
            | "likes"
            | "recent"
            | "duration"
            | "comments"
            | "rating"
            | "popularity";
        page?: number;
        pageSize?: number;
    }) => {
        return await VideoService.advancedSearchByPage(params);
    },
    ["advanced-search"],
    { revalidate: 604800, tags: ["advanced-search"] }, // 7 days
);

// ==========================================
// RELATED CONTENT - 7 day cache
// ==========================================

// Get videos by same categories
export const getVideosBySameCategories = unstable_cache(
    async (categories: string[], excludeVideoId: string, limit = 10) => {
        return await VideoService.getVideosBySameCategories(categories, excludeVideoId, limit);
    },
    ["same-category-videos"],
    { revalidate: 604800 }, // 7 days
);

// Get videos by same pornstar
export const getVideosBySamePornstar = unstable_cache(
    async (pornstars: string[], excludeVideoId: string, limit = 10) => {
        return await VideoService.getVideosBySamePornstar(pornstars, excludeVideoId, limit);
    },
    ["same-pornstar-videos"],
    { revalidate: 604800 }, // 7 days
);

// ==========================================
// WRITE OPERATIONS - Never cache these
// ==========================================

// Increment video views - MUST NOT BE CACHED
export async function incrementVideoViews(videoId: string): Promise<void> {
    try {
        await VideoService.incrementViews(videoId);
    } catch (error) {
        console.error("Error incrementing views:", error);
    }
}

// Call this function when new videos are added or content changes
export async function revalidateAllVideoCaches() {
    revalidateTag("featured-videos");
    revalidateTag("popular-videos");
    revalidateTag("ready-videos");
    revalidateTag("video-by-id");
    revalidateTag("related-videos");
    revalidateTag("videos-by-category");
    revalidateTag("all-videos");
    revalidateTag("all-videos-no-pagination");
    revalidateTag("video-search");
    revalidateTag("video-search-paginated");
    revalidateTag("advanced-search");
    revalidateTag("same-category-videos");
    revalidateTag("same-pornstar-videos");
}

// Bulk update video categories: add 'African' to all, add 'Kenyan' to videos with 'Ebony'
export async function bulkUpdateVideoCategories() {
    const { VideoService } = await import("@/lib/video-service");
    return await VideoService.bulkUpdateVideoCategories();
}

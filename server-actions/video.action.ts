// server-actions/video.action.ts
"use server";

import { PaginatedPageResult, VideoService } from "@/lib/video-service";
import { Video } from "@/types/video";
import { revalidateTag } from "next/cache";

// ==========================================
// HIGH-TRAFFIC READ OPERATIONS
// ==========================================

export async function getFeaturedVideos(limit = 10) {
    return await VideoService.getFeaturedVideos(limit);
}

export async function getPopularVideos(limit = 10) {
    return await VideoService.getPopularVideos(limit);
}

export async function getReadyVideos(limit = 50) {
    return await VideoService.getReadyVideos(limit);
}

export async function getVideoById(videoId: string) {
    return await VideoService.findByVideoId(videoId);
}

export async function getRelatedVideos(currentVideoId: string, limit = 20) {
    return await VideoService.getRelatedVideos(currentVideoId, limit);
}

// ==========================================
// PAGINATED/CATEGORY - Read operations
// ==========================================

export async function getVideosByCategory(params: {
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
}) {
    return await VideoService.getVideosByCategory(params);
}

export async function getVideos(params: {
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
}) {
    return await VideoService.getVideos({ params });
}

export async function getAllVideos(limit = 50) {
    return await VideoService.getAllVideos(limit);
}

// ==========================================
// DYNAMIC/SEARCH - Read operations
// ==========================================

export async function searchVideos(searchTerm: string, limit = 20) {
    if (!searchTerm || searchTerm.trim() === "") {
        return [];
    }
    return await VideoService.searchVideos(searchTerm, limit);
}

export async function searchVideosByPage(searchTerm: string, page = 1, pageSize = 20) {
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
}

export async function advancedSearchByPage(params: {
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
}) {
    return await VideoService.advancedSearchByPage(params);
}

// ==========================================
// RELATED CONTENT - Read operations
// ==========================================

export async function getVideosBySameCategories(categories: string[], excludeVideoId: string, limit = 10) {
    return await VideoService.getVideosBySameCategories(categories, excludeVideoId, limit);
}

export async function getVideosBySamePornstar(pornstars: string[], excludeVideoId: string, limit = 10) {
    return await VideoService.getVideosBySamePornstar(pornstars, excludeVideoId, limit);
}

// ==========================================
// WRITE OPERATIONS
// ==========================================

// Increment video views
export async function incrementVideoViews(videoId: string): Promise<void> {
    try {
        await VideoService.incrementViews(videoId);
    } catch (error) {
        console.error("Error incrementing views:", error);
    }
}

// Invalidate stale caches (no-op if cache is disabled)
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

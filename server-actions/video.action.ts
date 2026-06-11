// server-actions/video.action.ts
"use server";

import {PaginatedPageResult, VideoService} from "@/lib/video-service";
import {Video} from "@/types/video";

// Get all videos
export async function getAllVideos(limit = 50): Promise<Video[]> {
    try {
        return await VideoService.getAllVideos(limit);
    } catch (error) {
        console.error("Error fetching videos:", error);
        return [];
    }
}

// Get only ready videos (processed by Mux)
export async function getReadyVideos(limit = 50): Promise<Video[]> {
    try {
        return await VideoService.getReadyVideos(limit);
    } catch (error) {
        console.error("Error fetching ready videos:", error);
        return [];
    }
}

// Get videos by category with pagination and sorting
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
}): Promise<PaginatedPageResult<Video>> {
    try {
        return await VideoService.getVideosByCategory(params);
    } catch (error) {
        console.error(`Error fetching videos for category ${params.category}:`, error);
        return {
            data: [],
            total: 0,
            totalPages: 0,
            currentPage: params.page || 1,
            pageSize: params.pageSize || 20,
            hasNext: false,
            hasPrev: false,
        };
    }
}

// Get videos with pagination and sorting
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
}): Promise<PaginatedPageResult<Video>> {
    try {
        return await VideoService.getVideos({params: params});
    } catch (error) {
        console.error("Error fetching videos:", error);
        return {
            data: [],
            total: 0,
            totalPages: 0,
            currentPage: params.page || 1,
            pageSize: params.pageSize || 20,
            hasNext: false,
            hasPrev: false,
        };
    }
}

// Get single video by ID
export async function getVideoById(videoId: string): Promise<Video | null> {
    try {
        return await VideoService.findByVideoId(videoId);
    } catch (error) {
        console.error("Error fetching video:", error);
        return null;
    }
}

export async function getVideosByIds(videoIds: string[]): Promise<Video[]> {
    try {
        const videos = await Promise.all(
            videoIds.map((id) => VideoService.findByVideoId(id))
        );
        return videos.filter((v): v is Video => v !== null);
    } catch (error) {
        console.error("Error fetching videos by IDs:", error);
        return [];
    }
}

// Get featured videos (most viewed)
export async function getFeaturedVideos(limit = 10): Promise<Video[]> {
    try {
        return await VideoService.getFeaturedVideos(limit);
    } catch (error) {
        console.error("Error fetching featured videos:", error);
        return [];
    }
}

// Get popular videos (most liked)
export async function getPopularVideos(limit = 10): Promise<Video[]> {
    try {
        return await VideoService.getPopularVideos(limit);
    } catch (error) {
        console.error("Error fetching popular videos:", error);
        return [];
    }
}

// Search videos
export async function searchVideos(searchTerm: string, limit = 20): Promise<Video[]> {
    try {
        return await VideoService.searchVideos(searchTerm, limit);
    } catch (error) {
        console.error("Error searching videos:", error);
        return [];
    }
}

// Increment video views
export async function incrementVideoViews(videoId: string): Promise<void> {
    try {
        await VideoService.incrementViews(videoId);
    } catch (error) {
        console.error("Error incrementing views:", error);
    }
}

// server-actions/video.action.ts - Add this function

// Get related videos
export async function getRelatedVideos(currentVideoId: string, limit = 20): Promise<Video[]> {
    try {
        return await VideoService.getRelatedVideos(currentVideoId, limit);
    } catch (error) {
        console.error("Error fetching related videos:", error);
        return [];
    }
}

// Get videos by category
export async function getVideosBySameCategories(
    categories: string[],
    excludeVideoId: string,
    limit = 10,
): Promise<Video[]> {
    try {
        return await VideoService.getVideosBySameCategories(categories, excludeVideoId, limit);
    } catch (error) {
        console.error("Error fetching videos by category:", error);
        return [];
    }
}

// Get videos by pornstar
export async function getVideosBySamePornstar(
    pornstars: string[],
    excludeVideoId: string,
    limit = 10,
): Promise<Video[]> {
    try {
        return await VideoService.getVideosBySamePornstar(pornstars, excludeVideoId, limit);
    } catch (error) {
        console.error("Error fetching videos by pornstar:", error);
        return [];
    }
}

// server-actions/video.action.ts - Add page-based search

export async function searchVideosByPage(
    searchTerm: string,
    page = 1,
    pageSize = 20,
): Promise<PaginatedPageResult<Video>> {
    try {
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
    } catch (error) {
        console.error("Error searching videos:", error);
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
}): Promise<PaginatedPageResult<Video>> {
    try {
        return await VideoService.advancedSearchByPage(params);
    } catch (error) {
        console.error("Error in advanced search:", error);
        return {
            data: [],
            total: 0,
            totalPages: 0,
            currentPage: 1,
            pageSize: params.pageSize || 20,
            hasNext: false,
            hasPrev: false,
        };
    }
}

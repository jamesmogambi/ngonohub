// lib/video-service.ts
// Data fetching backed by MongoDB (replaces MySQL).
import { getDatabase } from "@/lib/mongodb";
import { VIDEO_COLLECTION } from "@/lib/schemas";
import { SearchService } from "./search-service";
import { Video, VideoInput } from "@/types/video";

function safeDateParse(dateString: string | undefined): number {
    if (!dateString) return Date.now();
    const d = new Date(dateString);
    return isNaN(d.getTime()) ? Date.now() : d.getTime();
}

export interface PaginatedPageResult<T> {
    data: T[];
    total: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
    hasNext: boolean;
    hasPrev: boolean;
    searchTime?: number;
}

function serializeVideoRow(row: any): Video {
    return {
        id: row._id,
        videoId: row.videoId,
        title: row.title,
        sourceUrl: row.sourceUrl,
        thumbnail: row.thumbnail ?? null,
        views: Number(row.views ?? 0),
        likes: Number(row.likes ?? 0),
        dislikes: Number(row.dislikes ?? 0),
        duration: row.duration ?? null,
        videoQuality: row.videoQuality ?? null,
        uploader: row.uploader ?? null,
        categories: row.categories || [],
        pornstars: row.pornstars || [],
        tags: row.tags || [],
        userLikes: row.userLikes || [],
        userDislikes: row.userDislikes || [],
        comments: row.comments || [],
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
        muxAssetId: row.muxAssetId ?? null,
        muxPlaybackId: row.muxPlaybackId ?? null,
        muxDuration: row.muxDuration ?? null,
        muxStatus: row.muxStatus ?? null,
        muxAspectRatio: row.muxAspectRatio ?? null,
        muxResolution: row.muxResolution ?? null,
    };
}

function serializeVideoRows(rows: any[]): Video[] {
    return rows.map(serializeVideoRow);
}

export class VideoService {
    static async create(videoData: any): Promise<Video> {
        const id = crypto.randomUUID();
        const now = new Date().toISOString();

        const doc = {
            _id: id,
            videoId: videoData.videoId,
            title: videoData.title,
            sourceUrl: videoData.sourceUrl,
            thumbnail: videoData.thumbnail ?? null,
            views: videoData.views ?? 0,
            likes: videoData.likes ?? 0,
            dislikes: videoData.dislikes ?? 0,
            duration: videoData.duration ?? null,
            videoQuality: videoData.videoQuality ?? null,
            uploader: videoData.uploader ?? null,
            categories: videoData.categories || [],
            pornstars: videoData.pornstars || [],
            tags: videoData.tags || [],
            userLikes: videoData.userLikes || [],
            userDislikes: videoData.userDislikes || [],
            comments: videoData.comments || [],
            createdAt: now,
            updatedAt: now,
            muxAssetId: videoData.muxAssetId ?? null,
            muxPlaybackId: videoData.muxPlaybackId ?? null,
            muxDuration: videoData.muxDuration ?? null,
            muxStatus: videoData.muxStatus ?? null,
            muxAspectRatio: videoData.muxAspectRatio ?? null,
            muxResolution: videoData.muxResolution ?? null,
        };

        const db = (await getDatabase()) as any;
        await db.collection(VIDEO_COLLECTION).insertOne(doc);

        return serializeVideoRow(doc);
    }

    static async findByVideoId(videoId: string): Promise<Video | null> {
        const db = (await getDatabase()) as any;
        const row = await db.collection(VIDEO_COLLECTION).findOne({ videoId });
        if (!row) return null;
        return serializeVideoRow(row);
    }

    static async findByMuxAssetId(muxAssetId: string): Promise<Video | null> {
        const db = (await getDatabase()) as any;
        const row = await db
            .collection(VIDEO_COLLECTION)
            .findOne({ muxAssetId });
        if (!row) return null;
        return serializeVideoRow(row);
    }

    static async getAllVideos(limit = 50): Promise<Video[]> {
        const db = (await getDatabase()) as any;
        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find({})
            .sort({ createdAt: -1 })
            .limit(limit)
            .toArray();
        return serializeVideoRows(rows);
    }

    static async getReadyVideos(limit = 50): Promise<Video[]> {
        const db = (await getDatabase()) as any;
        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find({ muxStatus: "ready" })
            .sort({ createdAt: -1 })
            .limit(limit)
            .toArray();
        return serializeVideoRows(rows);
    }

    static async getAllVideosForSitemap(): Promise<Video[]> {
        const db = (await getDatabase()) as any;
        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find({ muxStatus: "ready" })
            .sort({ createdAt: -1 })
            .toArray();
        return serializeVideoRows(rows);
    }

    static async getVideosByCategory(params: {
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
        const { category, page = 1, pageSize = 20, sortBy = "createdAt", sortOrder = "desc" } = params;

        const db = (await getDatabase()) as any;
        const match: any = { categories: category, muxStatus: "ready" };
        const total = await db.collection(VIDEO_COLLECTION).countDocuments(match);
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        let orderByCol = "createdAt";
        if (sortBy === "likes") orderByCol = "likes";
        else if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";

        const sortDir = sortOrder === "asc" ? 1 : -1;

        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find(match)
            .sort({ [orderByCol]: sortDir })
            .skip(offset)
            .limit(pageSize)
            .toArray();

        return {
            data: serializeVideoRows(rows),
            total,
            totalPages,
            currentPage: page,
            pageSize,
            hasNext: page < totalPages,
            hasPrev: page > 1,
        };
    }

    static async getFeaturedVideos(limit = 10): Promise<Video[]> {
        const db = (await getDatabase()) as any;
        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find({ muxStatus: "ready" })
            .sort({ views: -1 })
            .limit(limit)
            .toArray();
        return serializeVideoRows(rows);
    }

    static async getPopularVideos(limit = 10): Promise<Video[]> {
        const db = (await getDatabase()) as any;
        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find({ muxStatus: "ready" })
            .sort({ likes: -1 })
            .limit(limit)
            .toArray();
        return serializeVideoRows(rows);
    }

    static async getVideosByPornstar(pornstar: string, limit = 20): Promise<Video[]> {
        const db = (await getDatabase()) as any;
        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find({ pornstars: pornstar, muxStatus: "ready" })
            .sort({ createdAt: -1 })
            .limit(limit)
            .toArray();
        return serializeVideoRows(rows);
    }

    static async updateMuxData(
        videoId: string,
        muxData: {
            muxAssetId?: string;
            muxPlaybackId?: string;
            muxStatus?: "preparing" | "ready" | "errored";
            muxResolution?: string;
            muxAspectRatio?: string;
            muxDuration?: number;
            thumbnail?: string;
        },
    ): Promise<void> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) {
            throw new Error(`Video not found: ${videoId}`);
        }

        const setData: Record<string, any> = {};
        for (const [key, value] of Object.entries(muxData)) {
            if (value !== undefined) {
                setData[key] = value;
            }
        }
        setData.updatedAt = new Date().toISOString();

        if (Object.keys(setData).length > 0) {
            const db = (await getDatabase()) as any;
            await db
                .collection(VIDEO_COLLECTION)
                .updateOne({ _id: video.id }, { $set: setData });
        }
    }

    static async incrementViews(videoId: string): Promise<void> {
        const db = (await getDatabase()) as any;
        await db
            .collection(VIDEO_COLLECTION)
            .updateOne({ videoId }, { $inc: { views: 1 }, $set: { updatedAt: new Date().toISOString() } });
    }

    static async handleLikeOrDislike(videoId: string, userId: string, action: "like" | "dislike"): Promise<{
        success: boolean;
        message: string;
        likes: number;
        dislikes: number;
    }> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) {
            return { success: false, message: "Video not found", likes: 0, dislikes: 0 };
        }

        const hasLiked = (video.userLikes || []).includes(userId);
        const hasDisliked = (video.userDislikes || []).includes(userId);

        let likesDelta = 0;
        let dislikesDelta = 0;

        const db = (await getDatabase()) as any;

        if (action === "like") {
            if (hasLiked) {
                await db.collection(VIDEO_COLLECTION).updateOne(
                    { _id: video.id },
                    { $pull: { userLikes: userId }, $inc: { likes: -1 }, $set: { updatedAt: new Date().toISOString() } },
                );
                likesDelta = -1;
            } else {
                await db.collection(VIDEO_COLLECTION).updateOne(
                    { _id: video.id },
                    { $push: { userLikes: userId }, $inc: { likes: 1 }, $set: { updatedAt: new Date().toISOString() } },
                );
                likesDelta = 1;
                if (hasDisliked) {
                    await db.collection(VIDEO_COLLECTION).updateOne(
                        { _id: video.id },
                        { $pull: { userDislikes: userId }, $inc: { dislikes: -1 } },
                    );
                    dislikesDelta = -1;
                }
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                await db.collection(VIDEO_COLLECTION).updateOne(
                    { _id: video.id },
                    { $pull: { userDislikes: userId }, $inc: { dislikes: -1 }, $set: { updatedAt: new Date().toISOString() } },
                );
                dislikesDelta = -1;
            } else {
                await db.collection(VIDEO_COLLECTION).updateOne(
                    { _id: video.id },
                    { $push: { userDislikes: userId }, $inc: { dislikes: 1 }, $set: { updatedAt: new Date().toISOString() } },
                );
                dislikesDelta = 1;
                if (hasLiked) {
                    await db.collection(VIDEO_COLLECTION).updateOne(
                        { _id: video.id },
                        { $pull: { userLikes: userId }, $inc: { likes: -1 } },
                    );
                    likesDelta = -1;
                }
            }
        }

        const updated = await this.findByVideoId(videoId);

        return {
            success: true,
            message: `Video ${action}d successfully`,
            likes: updated?.likes ?? (video.likes ?? 0) + likesDelta,
            dislikes: updated?.dislikes ?? (video.dislikes ?? 0) + dislikesDelta,
        };
    }

    static async getVideoById(id: string): Promise<Video | null> {
        const db = (await getDatabase()) as any;
        const row = await db.collection(VIDEO_COLLECTION).findOne({ _id: id });
        if (!row) return null;
        return serializeVideoRow(row);
    }

    static async deleteVideo(videoId: string): Promise<boolean> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) return false;
        const db = (await getDatabase()) as any;
        await db.collection(VIDEO_COLLECTION).deleteOne({ _id: video.id });
        return true;
    }

    static async getVideoCount(): Promise<number> {
        const db = (await getDatabase()) as any;
        const count = await db
            .collection(VIDEO_COLLECTION)
            .countDocuments({ muxStatus: "ready" });
        return count;
    }

    private static getSearchScore(video: Video, term: string): number {
        let score = 0;
        if ((video.title || "").toLowerCase().includes(term)) score += 100;
        if (video.tags?.some((t) => t.toLowerCase().includes(term))) score += 10;
        if (video.categories?.some((c) => c.toLowerCase().includes(term))) score += 10;
        if (video.pornstars?.some((p) => p.toLowerCase().includes(term))) score += 10;
        return score;
    }

    static async searchVideos(searchTerm: string, limit = 20): Promise<Video[]> {
        if (!searchTerm || searchTerm.trim() === "") return [];
        const term = searchTerm.toLowerCase();
        const candidates = await this.getAllVideosForSitemap();
        return candidates
            .filter((v) => this.getSearchScore(v, term) > 0)
            .sort((a, b) => {
                const byScore = this.getSearchScore(b, term) - this.getSearchScore(a, term);
                if (byScore !== 0) return byScore;
                const byViews = (b.views ?? 0) - (a.views ?? 0);
                if (byViews !== 0) return byViews;
                return safeDateParse(b.createdAt) - safeDateParse(a.createdAt);
            })
            .slice(0, limit);
    }

    static async getRelatedVideos(currentVideoId: string, limit = 10): Promise<Video[]> {
        const currentVideo = await this.findByVideoId(currentVideoId);
        if (!currentVideo) return [];

        const relatedVideosMap = new Map<string, { video: Video; score: number }>();

        const db = (await getDatabase()) as any;

        if (currentVideo.categories && currentVideo.categories.length > 0) {
            for (const category of currentVideo.categories.slice(0, 3)) {
                const rows = await db
                    .collection(VIDEO_COLLECTION)
                    .find({
                        categories: category,
                        muxStatus: "ready",
                        videoId: { $ne: currentVideoId },
                    })
                    .limit(limit)
                    .toArray();
                for (const row of rows) {
                    const video = serializeVideoRow(row);
                    const existing = relatedVideosMap.get(video.videoId);
                    if (existing) {
                        existing.score += 2;
                    } else {
                        relatedVideosMap.set(video.videoId, { video, score: 2 });
                    }
                }
            }
        }

        if (currentVideo.pornstars && currentVideo.pornstars.length > 0) {
            for (const pornstar of currentVideo.pornstars.slice(0, 3)) {
                const rows = await db
                    .collection(VIDEO_COLLECTION)
                    .find({
                        pornstars: pornstar,
                        muxStatus: "ready",
                        videoId: { $ne: currentVideoId },
                    })
                    .limit(limit)
                    .toArray();
                for (const row of rows) {
                    const video = serializeVideoRow(row);
                    const existing = relatedVideosMap.get(video.videoId);
                    if (existing) {
                        existing.score += 3;
                    } else {
                        relatedVideosMap.set(video.videoId, { video, score: 3 });
                    }
                }
            }
        }

        if (relatedVideosMap.size < limit) {
            const remainingCount = limit - relatedVideosMap.size;
            const recentVideos = await this.getReadyVideos(remainingCount + 5);
            for (const video of recentVideos) {
                if (video.videoId !== currentVideoId && !relatedVideosMap.has(video.videoId)) {
                    relatedVideosMap.set(video.videoId, { video, score: 1 });
                }
            }
        }

        return Array.from(relatedVideosMap.values())
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map((item) => item.video);
    }

    static async getVideosBySameCategories(
        categories: string[],
        excludeVideoId: string,
        limit = 10,
    ): Promise<Video[]> {
        if (!categories || categories.length === 0) return [];
        const db = (await getDatabase()) as any;
        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find({
                categories: categories[0],
                muxStatus: "ready",
                videoId: { $ne: excludeVideoId },
            })
            .limit(limit)
            .toArray();
        return serializeVideoRows(rows);
    }

    static async getVideosBySamePornstar(
        pornstars: string[],
        excludeVideoId: string,
        limit = 10,
    ): Promise<Video[]> {
        if (!pornstars || pornstars.length === 0) return [];
        const db = (await getDatabase()) as any;
        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find({
                pornstars: pornstars[0],
                muxStatus: "ready",
                videoId: { $ne: excludeVideoId },
            })
            .limit(limit)
            .toArray();
        return serializeVideoRows(rows);
    }

    static async bulkUpdateVideoCategories(): Promise<{ updated: number; errors: number }> {
        const db = (await getDatabase()) as any;
        const rows = await db.collection(VIDEO_COLLECTION).find({}).toArray();
        let updated = 0;
        let errors = 0;

        for (let i = 0; i < rows.length; i += 500) {
            const chunk = rows.slice(i, i + 500);
            try {
                for (const row of chunk) {
                    const currentCategories: string[] = row.categories || [];
                    const newCategories = [...new Set([...currentCategories, "African"])];
                    if (currentCategories.includes("Ebony")) {
                        newCategories.push("Kenyan");
                    }
                    await db
                        .collection(VIDEO_COLLECTION)
                        .updateOne(
                            { _id: row._id },
                            {
                                $set: {
                                    categories: [...new Set(newCategories)],
                                    updatedAt: new Date().toISOString(),
                                },
                            },
                        );
                    updated++;
                }
            } catch (err) {
                console.error("Error committing batch starting at index", i, err);
                errors += chunk.length;
            }
        }

        return { updated, errors };
    }

    static async getRecommendedVideos(userId: string, limit = 10): Promise<Video[]> {
        return this.getFeaturedVideos(limit);
    }

    static async getVideos({
        params,
    }: {
        params: {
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
        };
    }): Promise<PaginatedPageResult<Video>> {
        const { page = 1, pageSize = 20, sortBy = "createdAt", sortOrder = "desc" } = params;

        const db = (await getDatabase()) as any;
        const match = { muxStatus: "ready" };
        const total = await db.collection(VIDEO_COLLECTION).countDocuments(match);
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        let orderByCol = "createdAt";
        if (sortBy === "likes") orderByCol = "likes";
        else if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";

        const sortDir = sortOrder === "asc" ? 1 : -1;

        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find(match)
            .sort({ [orderByCol]: sortDir })
            .skip(offset)
            .limit(pageSize)
            .toArray();

        return {
            data: serializeVideoRows(rows),
            total,
            totalPages,
            currentPage: page,
            pageSize,
            hasNext: page < totalPages,
            hasPrev: page > 1,
        };
    }

    static async searchVideosByPage(
        searchTerm: string,
        page = 1,
        pageSize = 20,
    ): Promise<PaginatedPageResult<Video>> {
        const startTime = Date.now();
        if (!searchTerm || searchTerm.trim() === "") {
            return {
                data: [],
                total: 0,
                totalPages: 0,
                currentPage: 1,
                pageSize,
                hasNext: false,
                hasPrev: false,
                searchTime: 0,
            };
        }

        const term = searchTerm.toLowerCase();
        const candidates = await this.getAllVideosForSitemap();
        const matches = candidates
            .filter((v) => this.getSearchScore(v, term) > 0)
            .sort((a, b) => {
                const byScore = this.getSearchScore(b, term) - this.getSearchScore(a, term);
                if (byScore !== 0) return byScore;
                const byViews = (b.views ?? 0) - (a.views ?? 0);
                if (byViews !== 0) return byViews;
                return safeDateParse(b.createdAt) - safeDateParse(a.createdAt);
            });

        const total = matches.length;
        const totalPages = total === 0 ? 0 : Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;
        const results = matches.slice(offset, offset + pageSize);

        if (page === 1) {
            SearchService.trackSearchTerm(searchTerm).catch((err) =>
                console.error("Error tracking search term:", err),
            );
        }

        return {
            data: results,
            total,
            totalPages,
            currentPage: page,
            pageSize,
            hasNext: page < totalPages,
            hasPrev: page > 1,
            searchTime: (Date.now() - startTime) / 1000,
        };
    }

    static async advancedSearchByPage(params: {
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
        const startTime = Date.now();
        const { query, category, pornstar, sortBy = "relevance", page = 1, pageSize = 20 } = params;

        if (!query || query.trim() === "") {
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

        const db = (await getDatabase()) as any;
        const match: any = { muxStatus: "ready" };
        if (category) match.categories = category;
        if (pornstar) match.pornstars = pornstar;

        const total = await db.collection(VIDEO_COLLECTION).countDocuments(match);
        const totalPages = Math.ceil(total / pageSize);

        let orderByCol = "createdAt";
        if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";
        else if (sortBy === "likes" || sortBy === "rating") orderByCol = "likes";
        else if (sortBy === "recent") orderByCol = "createdAt";
        else if (sortBy === "duration") orderByCol = "muxDuration";

        const sortDir = -1;
        const offset = (page - 1) * pageSize;

        const rows = await db
            .collection(VIDEO_COLLECTION)
            .find(match)
            .sort({ [orderByCol]: sortDir })
            .skip(offset)
            .limit(pageSize)
            .toArray();

        let results = serializeVideoRows(rows);

        if (sortBy === "relevance" && page === 1) {
            results.sort((a, b) => {
                const aExact = a.title.toLowerCase() === query.toLowerCase() ? 1 : 0;
                const bExact = b.title.toLowerCase() === query.toLowerCase() ? 1 : 0;
                if (aExact !== bExact) return bExact - aExact;
                return a.title.localeCompare(b.title);
            });
        }

        return {
            data: results,
            total,
            totalPages,
            currentPage: page,
            pageSize,
            hasNext: page < totalPages,
            hasPrev: page > 1,
            searchTime: (Date.now() - startTime) / 1000,
        };
    }
}

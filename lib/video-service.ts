// lib/video-service.ts
import { sql } from "./db";
import { SearchService } from "./search-service";
import { Video, VideoInput } from "@/types/video";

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
        id: row.id,
        videoId: row.video_id,
        title: row.title,
        sourceUrl: row.source_url,
        thumbnail: row.thumbnail ?? null,
        views: Number(row.views ?? 0),
        likes: Number(row.likes ?? 0),
        dislikes: Number(row.dislikes ?? 0),
        duration: row.duration ?? null,
        videoQuality: row.video_quality ?? null,
        uploader: row.uploader ?? null,
        categories: row.categories || [],
        pornstars: row.pornstars || [],
        tags: row.tags || [],
        userLikes: row.user_likes || [],
        userDislikes: row.user_dislikes || [],
        comments: row.comments || [],
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        muxAssetId: row.mux_asset_id ?? null,
        muxPlaybackId: row.mux_playback_id ?? null,
        muxDuration: row.mux_duration ?? null,
        muxStatus: row.mux_status ?? null,
        muxAspectRatio: row.mux_aspect_ratio ?? null,
        muxResolution: row.mux_resolution ?? null,
    };
}

function serializeVideoRows(rows: any[]): Video[] {
    return rows.map(serializeVideoRow);
}

export class VideoService {
    static async create(videoData: any): Promise<Video> {
        const id = crypto.randomUUID();
        const now = new Date().toISOString();

        await sql`
            INSERT INTO videos (id, video_id, title, source_url, thumbnail, views, likes, dislikes, duration, video_quality, uploader, categories, pornstars, tags, user_likes, user_dislikes, comments, created_at, updated_at, mux_asset_id, mux_playback_id, mux_duration, mux_status, mux_aspect_ratio, mux_resolution)
            VALUES (${id}, ${videoData.videoId}, ${videoData.title}, ${videoData.sourceUrl}, ${videoData.thumbnail ?? null}, ${videoData.views ?? 0}, ${videoData.likes ?? 0}, ${videoData.dislikes ?? 0}, ${videoData.duration ?? null}, ${videoData.videoQuality ?? null}, ${videoData.uploader ?? null}, ${videoData.categories || []}, ${videoData.pornstars || []}, ${videoData.tags || []}, ${videoData.userLikes || []}, ${videoData.userDislikes || []}, ${videoData.comments || []}, ${now}, ${now}, ${videoData.muxAssetId ?? null}, ${videoData.muxPlaybackId ?? null}, ${videoData.muxDuration ?? null}, ${videoData.muxStatus ?? null}, ${videoData.muxAspectRatio ?? null}, ${videoData.muxResolution ?? null})
        `;

        return serializeVideoRow({ ...videoData, id, video_id: videoData.videoId, created_at: now, updated_at: now });
    }

    static async findByVideoId(videoId: string): Promise<Video | null> {
        const rows = await sql`SELECT * FROM videos WHERE video_id = ${videoId} LIMIT 1`;
        if (rows.length === 0) return null;
        return serializeVideoRow(rows[0]);
    }

    static async findByMuxAssetId(muxAssetId: string): Promise<Video | null> {
        const rows = await sql`SELECT * FROM videos WHERE mux_asset_id = ${muxAssetId} LIMIT 1`;
        if (rows.length === 0) return null;
        return serializeVideoRow(rows[0]);
    }

    static async getAllVideos(limit = 50): Promise<Video[]> {
        const rows = await sql`SELECT * FROM videos ORDER BY created_at DESC LIMIT ${limit}`;
        return serializeVideoRows(rows);
    }

    static async getReadyVideos(limit = 50): Promise<Video[]> {
        const rows = await sql`SELECT * FROM videos WHERE mux_status = 'ready' ORDER BY created_at DESC LIMIT ${limit}`;
        return serializeVideoRows(rows);
    }

    static async getAllVideosForSitemap(): Promise<Video[]> {
        const rows = await sql`SELECT * FROM videos WHERE mux_status = 'ready' ORDER BY created_at DESC`;
        return serializeVideoRows(rows);
    }

    static async getVideosByCategory(params: {
        category: string;
        page?: number;
        pageSize?: number;
        sortBy?: "createdAt" | "views" | "likes" | "title" | "muxDuration" | "commentCount" | "rating" | "popularity";
        sortOrder?: "asc" | "desc";
    }): Promise<PaginatedPageResult<Video>> {
        const { category, page = 1, pageSize = 20, sortBy = "createdAt", sortOrder = "desc" } = params;

        const countRows = await sql`SELECT COUNT(*) as count FROM videos WHERE JSON_CONTAINS(categories, ${JSON.stringify(category)}) AND mux_status = 'ready'`;
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        let orderByCol = "created_at";
        if (sortBy === "likes") orderByCol = "likes";
        else if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration", "mux_asset_id"].includes(orderByCol) ? orderByCol : "created_at";
        const safeDir = sortOrder === "asc" ? "ASC" : "DESC";

        const rows = await sql.query(
            `SELECT * FROM videos WHERE JSON_CONTAINS(categories, $1) AND mux_status = 'ready' ORDER BY ${safeCol} ${safeDir} LIMIT $2 OFFSET $3`,
            [JSON.stringify(category), pageSize, offset],
        );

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
        const rows = await sql`SELECT * FROM videos WHERE mux_status = 'ready' ORDER BY views DESC LIMIT ${limit}`;
        return serializeVideoRows(rows);
    }

    static async getPopularVideos(limit = 10): Promise<Video[]> {
        const rows = await sql`SELECT * FROM videos WHERE mux_status = 'ready' ORDER BY likes DESC LIMIT ${limit}`;
        return serializeVideoRows(rows);
    }

    static async getVideosByPornstar(pornstar: string, limit = 20): Promise<Video[]> {
        const rows = await sql`
            SELECT * FROM videos
            WHERE JSON_CONTAINS(pornstars, ${JSON.stringify(pornstar)}) AND mux_status = 'ready'
            ORDER BY created_at DESC
            LIMIT ${limit}
        `;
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

        const setParts: string[] = [];
        const values: any[] = [];
        let paramIdx = 1;

        for (const [key, value] of Object.entries(muxData)) {
            if (value !== undefined) {
                const colName = key.replace(/([A-Z])/g, "_$1").toLowerCase();
                setParts.push(`${colName} = $${paramIdx}`);
                values.push(value);
                paramIdx++;
            }
        }

        setParts.push("updated_at = NOW()");

        if (setParts.length > 0) {
            values.push(video.id);
            await sql.query(
                `UPDATE videos SET ${setParts.join(", ")} WHERE id = $${paramIdx}`,
                values,
            );
        }
    }

    static async incrementViews(videoId: string): Promise<void> {
        await sql`
            UPDATE videos SET views = views + 1, updated_at = NOW()
            WHERE video_id = ${videoId}
        `;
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

        if (action === "like") {
            if (hasLiked) {
                await sql`UPDATE videos SET user_likes = JSON_REMOVE(user_likes, JSON_UNQUOTE(JSON_SEARCH(user_likes, 'one', ${userId}))), likes = likes - 1, updated_at = NOW() WHERE id = ${video.id}`;
                likesDelta = -1;
            } else {
                await sql`UPDATE videos SET user_likes = JSON_ARRAY_APPEND(user_likes, ', likes = likes + 1, updated_at = NOW() WHERE id = ${video.id}`;
                likesDelta = 1;
                if (hasDisliked) {
                    await sql`UPDATE videos SET user_dislikes = JSON_REMOVE(user_dislikes, JSON_UNQUOTE(JSON_SEARCH(user_dislikes, 'one', ${userId}))), dislikes = dislikes - 1, updated_at = NOW() WHERE id = ${video.id}`;
                    dislikesDelta = -1;
                }
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                await sql`UPDATE videos SET user_dislikes = JSON_REMOVE(user_dislikes, JSON_UNQUOTE(JSON_SEARCH(user_dislikes, 'one', ${userId}))), dislikes = dislikes - 1, updated_at = NOW() WHERE id = ${video.id}`;
                dislikesDelta = -1;
            } else {
                await sql`UPDATE videos SET user_dislikes = JSON_ARRAY_APPEND(user_dislikes, ', dislikes = dislikes + 1, updated_at = NOW() WHERE id = ${video.id}`;
                dislikesDelta = 1;
                if (hasLiked) {
                    await sql`UPDATE videos SET user_likes = JSON_REMOVE(user_likes, JSON_UNQUOTE(JSON_SEARCH(user_likes, 'one', ${userId}))), likes = likes - 1, updated_at = NOW() WHERE id = ${video.id}`;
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
        const rows = await sql`SELECT * FROM videos WHERE id = ${id} LIMIT 1`;
        if (rows.length === 0) return null;
        return serializeVideoRow(rows[0]);
    }

    static async deleteVideo(videoId: string): Promise<boolean> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) return false;
        await sql`DELETE FROM videos WHERE id = ${video.id}`;
        return true;
    }

    static async getVideoCount(): Promise<number> {
        const rows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        return Number(rows[0].count);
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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            })
            .slice(0, limit);
    }

    static async getRelatedVideos(currentVideoId: string, limit = 10): Promise<Video[]> {
        const currentVideo = await this.findByVideoId(currentVideoId);
        if (!currentVideo) return [];

        const relatedVideosMap = new Map<string, { video: Video; score: number }>();

        if (currentVideo.categories && currentVideo.categories.length > 0) {
                for (const category of currentVideo.categories.slice(0, 3)) {
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(categories, ${JSON.stringify(category)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(pornstars, ${JSON.stringify(pornstar)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${categories[0]} = ANY(categories) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async getVideosBySamePornstar(
        pornstars: string[],
        excludeVideoId: string,
        limit = 10,
    ): Promise<Video[]> {
        if (!pornstars || pornstars.length === 0) return [];
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${pornstars[0]} = ANY(pornstars) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async bulkUpdateVideoCategories(): Promise<{ updated: number; errors: number }> {
        const rows = await sql`SELECT id, categories FROM videos`;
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
                    await sql`
                        UPDATE videos
                        SET categories = ${[...new Set(newCategories)]}, updated_at = NOW()
                        WHERE id = ${row.id}
                    `;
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
            sortBy?: "createdAt" | "views" | "likes" | "title" | "muxDuration" | "commentCount" | "rating" | "popularity";
            sortOrder?: "asc" | "desc";
        };
    }): Promise<PaginatedPageResult<Video>> {
        const { page = 1, pageSize = 20, sortBy = "createdAt", sortOrder = "desc" } = params;

        const countRows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        let orderByCol = "created_at";
        if (sortBy === "likes") orderByCol = "likes";
        else if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";
        const safeDir = sortOrder === "asc" ? "ASC" : "DESC";

        const rows = await sql.query(
            `SELECT * FROM videos WHERE mux_status = 'ready' ORDER BY ${safeCol} ${safeDir} LIMIT $1 OFFSET $2`,
            [pageSize, offset],
        );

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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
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
        sortBy?: "relevance" | "views" | "likes" | "recent" | "duration" | "comments" | "rating" | "popularity";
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

        const whereParts: string[] = [];
        const values: any[] = [];
        let paramIdx = 1;

        if (category) {
            whereParts.push(`categories = ANY($${paramIdx}::text[])`);
            values.push([category]);
            paramIdx++;
        }
        if (pornstar) {
            whereParts.push(`pornstars = ANY($${paramIdx}::text[])`);
            values.push([pornstar]);
            paramIdx++;
        }
        whereParts.push(`mux_status = 'ready'`);

        const whereClause = whereParts.length > 0 ? `WHERE ${whereParts.join(" AND ")}` : "";

        const countRows = await sql.query(
            `SELECT COUNT(*) as count FROM videos ${whereClause}`,
            values,
        );
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);

        let orderByCol = "created_at";
        if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";
        else if (sortBy === "likes" || sortBy === "rating") orderByCol = "likes";
        else if (sortBy === "recent") orderByCol = "created_at";
        else if (sortBy === "duration") orderByCol = "mux_duration";

        const offset = (page - 1) * pageSize;

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";

        const dataRows = await sql.query(
            `SELECT * FROM videos ${whereClause} ORDER BY ${safeCol} DESC LIMIT $${paramIdx} OFFSET $${paramIdx + 1}`,
            [...values, pageSize, offset],
        );

        let results = serializeVideoRows(dataRows);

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
, ${userId}), likes = likes + 1, updated_at = NOW() WHERE id = ${video.id}`;
                likesDelta = 1;
                if (hasDisliked) {
                    await sql`UPDATE videos SET user_dislikes = JSON_REMOVE(user_dislikes, JSON_UNQUOTE(JSON_SEARCH(user_dislikes, 'one', ${userId}))), dislikes = dislikes - 1, updated_at = NOW() WHERE id = ${video.id}`;
                    dislikesDelta = -1;
                }
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                await sql`UPDATE videos SET user_dislikes = JSON_REMOVE(user_dislikes, JSON_UNQUOTE(JSON_SEARCH(user_dislikes, 'one', ${userId}))), dislikes = dislikes - 1, updated_at = NOW() WHERE id = ${video.id}`;
                dislikesDelta = -1;
            } else {
                await sql`UPDATE videos SET user_dislikes = array_append(user_dislikes, ${userId}), dislikes = dislikes + 1, updated_at = NOW() WHERE id = ${video.id}`;
                dislikesDelta = 1;
                if (hasLiked) {
                    await sql`UPDATE videos SET user_likes = JSON_REMOVE(user_likes, JSON_UNQUOTE(JSON_SEARCH(user_likes, 'one', ${userId}))), likes = likes - 1, updated_at = NOW() WHERE id = ${video.id}`;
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
        const rows = await sql`SELECT * FROM videos WHERE id = ${id} LIMIT 1`;
        if (rows.length === 0) return null;
        return serializeVideoRow(rows[0]);
    }

    static async deleteVideo(videoId: string): Promise<boolean> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) return false;
        await sql`DELETE FROM videos WHERE id = ${video.id}`;
        return true;
    }

    static async getVideoCount(): Promise<number> {
        const rows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        return Number(rows[0].count);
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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            })
            .slice(0, limit);
    }

    static async getRelatedVideos(currentVideoId: string, limit = 10): Promise<Video[]> {
        const currentVideo = await this.findByVideoId(currentVideoId);
        if (!currentVideo) return [];

        const relatedVideosMap = new Map<string, { video: Video; score: number }>();

        if (currentVideo.categories && currentVideo.categories.length > 0) {
                for (const category of currentVideo.categories.slice(0, 3)) {
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(categories, ${JSON.stringify(category)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(pornstars, ${JSON.stringify(pornstar)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${categories[0]} = ANY(categories) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async getVideosBySamePornstar(
        pornstars: string[],
        excludeVideoId: string,
        limit = 10,
    ): Promise<Video[]> {
        if (!pornstars || pornstars.length === 0) return [];
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${pornstars[0]} = ANY(pornstars) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async bulkUpdateVideoCategories(): Promise<{ updated: number; errors: number }> {
        const rows = await sql`SELECT id, categories FROM videos`;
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
                    await sql`
                        UPDATE videos
                        SET categories = ${[...new Set(newCategories)]}, updated_at = NOW()
                        WHERE id = ${row.id}
                    `;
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
            sortBy?: "createdAt" | "views" | "likes" | "title" | "muxDuration" | "commentCount" | "rating" | "popularity";
            sortOrder?: "asc" | "desc";
        };
    }): Promise<PaginatedPageResult<Video>> {
        const { page = 1, pageSize = 20, sortBy = "createdAt", sortOrder = "desc" } = params;

        const countRows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        let orderByCol = "created_at";
        if (sortBy === "likes") orderByCol = "likes";
        else if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";
        const safeDir = sortOrder === "asc" ? "ASC" : "DESC";

        const rows = await sql.query(
            `SELECT * FROM videos WHERE mux_status = 'ready' ORDER BY ${safeCol} ${safeDir} LIMIT $1 OFFSET $2`,
            [pageSize, offset],
        );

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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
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
        sortBy?: "relevance" | "views" | "likes" | "recent" | "duration" | "comments" | "rating" | "popularity";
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

        const whereParts: string[] = [];
        const values: any[] = [];
        let paramIdx = 1;

        if (category) {
            whereParts.push(`categories = ANY($${paramIdx}::text[])`);
            values.push([category]);
            paramIdx++;
        }
        if (pornstar) {
            whereParts.push(`pornstars = ANY($${paramIdx}::text[])`);
            values.push([pornstar]);
            paramIdx++;
        }
        whereParts.push(`mux_status = 'ready'`);

        const whereClause = whereParts.length > 0 ? `WHERE ${whereParts.join(" AND ")}` : "";

        const countRows = await sql.query(
            `SELECT COUNT(*) as count FROM videos ${whereClause}`,
            values,
        );
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);

        let orderByCol = "created_at";
        if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";
        else if (sortBy === "likes" || sortBy === "rating") orderByCol = "likes";
        else if (sortBy === "recent") orderByCol = "created_at";
        else if (sortBy === "duration") orderByCol = "mux_duration";

        const offset = (page - 1) * pageSize;

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";

        const dataRows = await sql.query(
            `SELECT * FROM videos ${whereClause} ORDER BY ${safeCol} DESC LIMIT $${paramIdx} OFFSET $${paramIdx + 1}`,
            [...values, pageSize, offset],
        );

        let results = serializeVideoRows(dataRows);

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
, ${userId}), dislikes = dislikes + 1, updated_at = NOW() WHERE id = ${video.id}`;
                dislikesDelta = 1;
                if (hasLiked) {
                    await sql`UPDATE videos SET user_likes = JSON_REMOVE(user_likes, JSON_UNQUOTE(JSON_SEARCH(user_likes, 'one', ${userId}))), likes = likes - 1, updated_at = NOW() WHERE id = ${video.id}`;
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
        const rows = await sql`SELECT * FROM videos WHERE id = ${id} LIMIT 1`;
        if (rows.length === 0) return null;
        return serializeVideoRow(rows[0]);
    }

    static async deleteVideo(videoId: string): Promise<boolean> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) return false;
        await sql`DELETE FROM videos WHERE id = ${video.id}`;
        return true;
    }

    static async getVideoCount(): Promise<number> {
        const rows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        return Number(rows[0].count);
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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            })
            .slice(0, limit);
    }

    static async getRelatedVideos(currentVideoId: string, limit = 10): Promise<Video[]> {
        const currentVideo = await this.findByVideoId(currentVideoId);
        if (!currentVideo) return [];

        const relatedVideosMap = new Map<string, { video: Video; score: number }>();

        if (currentVideo.categories && currentVideo.categories.length > 0) {
                for (const category of currentVideo.categories.slice(0, 3)) {
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(categories, ${JSON.stringify(category)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(pornstars, ${JSON.stringify(pornstar)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${categories[0]} = ANY(categories) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async getVideosBySamePornstar(
        pornstars: string[],
        excludeVideoId: string,
        limit = 10,
    ): Promise<Video[]> {
        if (!pornstars || pornstars.length === 0) return [];
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${pornstars[0]} = ANY(pornstars) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async bulkUpdateVideoCategories(): Promise<{ updated: number; errors: number }> {
        const rows = await sql`SELECT id, categories FROM videos`;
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
                    await sql`
                        UPDATE videos
                        SET categories = ${[...new Set(newCategories)]}, updated_at = NOW()
                        WHERE id = ${row.id}
                    `;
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
            sortBy?: "createdAt" | "views" | "likes" | "title" | "muxDuration" | "commentCount" | "rating" | "popularity";
            sortOrder?: "asc" | "desc";
        };
    }): Promise<PaginatedPageResult<Video>> {
        const { page = 1, pageSize = 20, sortBy = "createdAt", sortOrder = "desc" } = params;

        const countRows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        let orderByCol = "created_at";
        if (sortBy === "likes") orderByCol = "likes";
        else if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";
        const safeDir = sortOrder === "asc" ? "ASC" : "DESC";

        const rows = await sql.query(
            `SELECT * FROM videos WHERE mux_status = 'ready' ORDER BY ${safeCol} ${safeDir} LIMIT $1 OFFSET $2`,
            [pageSize, offset],
        );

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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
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
        sortBy?: "relevance" | "views" | "likes" | "recent" | "duration" | "comments" | "rating" | "popularity";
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

        const whereParts: string[] = [];
        const values: any[] = [];
        let paramIdx = 1;

        if (category) {
            whereParts.push(`categories = ANY($${paramIdx}::text[])`);
            values.push([category]);
            paramIdx++;
        }
        if (pornstar) {
            whereParts.push(`pornstars = ANY($${paramIdx}::text[])`);
            values.push([pornstar]);
            paramIdx++;
        }
        whereParts.push(`mux_status = 'ready'`);

        const whereClause = whereParts.length > 0 ? `WHERE ${whereParts.join(" AND ")}` : "";

        const countRows = await sql.query(
            `SELECT COUNT(*) as count FROM videos ${whereClause}`,
            values,
        );
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);

        let orderByCol = "created_at";
        if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";
        else if (sortBy === "likes" || sortBy === "rating") orderByCol = "likes";
        else if (sortBy === "recent") orderByCol = "created_at";
        else if (sortBy === "duration") orderByCol = "mux_duration";

        const offset = (page - 1) * pageSize;

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";

        const dataRows = await sql.query(
            `SELECT * FROM videos ${whereClause} ORDER BY ${safeCol} DESC LIMIT $${paramIdx} OFFSET $${paramIdx + 1}`,
            [...values, pageSize, offset],
        );

        let results = serializeVideoRows(dataRows);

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
, ${userId}), likes = likes + 1, updated_at = NOW() WHERE id = ${video.id}`;
                likesDelta = 1;
                if (hasDisliked) {
                    await sql`UPDATE videos SET user_dislikes = JSON_REMOVE(user_dislikes, JSON_UNQUOTE(JSON_SEARCH(user_dislikes, 'one', ${userId}))), dislikes = dislikes - 1, updated_at = NOW() WHERE id = ${video.id}`;
                    dislikesDelta = -1;
                }
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                await sql`UPDATE videos SET user_dislikes = JSON_REMOVE(user_dislikes, JSON_UNQUOTE(JSON_SEARCH(user_dislikes, 'one', ${userId}))), dislikes = dislikes - 1, updated_at = NOW() WHERE id = ${video.id}`;
                dislikesDelta = -1;
            } else {
                await sql`UPDATE videos SET user_dislikes = JSON_ARRAY_APPEND(user_dislikes, ', dislikes = dislikes + 1, updated_at = NOW() WHERE id = ${video.id}`;
                dislikesDelta = 1;
                if (hasLiked) {
                    await sql`UPDATE videos SET user_likes = JSON_REMOVE(user_likes, JSON_UNQUOTE(JSON_SEARCH(user_likes, 'one', ${userId}))), likes = likes - 1, updated_at = NOW() WHERE id = ${video.id}`;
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
        const rows = await sql`SELECT * FROM videos WHERE id = ${id} LIMIT 1`;
        if (rows.length === 0) return null;
        return serializeVideoRow(rows[0]);
    }

    static async deleteVideo(videoId: string): Promise<boolean> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) return false;
        await sql`DELETE FROM videos WHERE id = ${video.id}`;
        return true;
    }

    static async getVideoCount(): Promise<number> {
        const rows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        return Number(rows[0].count);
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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            })
            .slice(0, limit);
    }

    static async getRelatedVideos(currentVideoId: string, limit = 10): Promise<Video[]> {
        const currentVideo = await this.findByVideoId(currentVideoId);
        if (!currentVideo) return [];

        const relatedVideosMap = new Map<string, { video: Video; score: number }>();

        if (currentVideo.categories && currentVideo.categories.length > 0) {
                for (const category of currentVideo.categories.slice(0, 3)) {
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(categories, ${JSON.stringify(category)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(pornstars, ${JSON.stringify(pornstar)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${categories[0]} = ANY(categories) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async getVideosBySamePornstar(
        pornstars: string[],
        excludeVideoId: string,
        limit = 10,
    ): Promise<Video[]> {
        if (!pornstars || pornstars.length === 0) return [];
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${pornstars[0]} = ANY(pornstars) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async bulkUpdateVideoCategories(): Promise<{ updated: number; errors: number }> {
        const rows = await sql`SELECT id, categories FROM videos`;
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
                    await sql`
                        UPDATE videos
                        SET categories = ${[...new Set(newCategories)]}, updated_at = NOW()
                        WHERE id = ${row.id}
                    `;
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
            sortBy?: "createdAt" | "views" | "likes" | "title" | "muxDuration" | "commentCount" | "rating" | "popularity";
            sortOrder?: "asc" | "desc";
        };
    }): Promise<PaginatedPageResult<Video>> {
        const { page = 1, pageSize = 20, sortBy = "createdAt", sortOrder = "desc" } = params;

        const countRows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        let orderByCol = "created_at";
        if (sortBy === "likes") orderByCol = "likes";
        else if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";
        const safeDir = sortOrder === "asc" ? "ASC" : "DESC";

        const rows = await sql.query(
            `SELECT * FROM videos WHERE mux_status = 'ready' ORDER BY ${safeCol} ${safeDir} LIMIT $1 OFFSET $2`,
            [pageSize, offset],
        );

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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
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
        sortBy?: "relevance" | "views" | "likes" | "recent" | "duration" | "comments" | "rating" | "popularity";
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

        const whereParts: string[] = [];
        const values: any[] = [];
        let paramIdx = 1;

        if (category) {
            whereParts.push(`categories = ANY($${paramIdx}::text[])`);
            values.push([category]);
            paramIdx++;
        }
        if (pornstar) {
            whereParts.push(`pornstars = ANY($${paramIdx}::text[])`);
            values.push([pornstar]);
            paramIdx++;
        }
        whereParts.push(`mux_status = 'ready'`);

        const whereClause = whereParts.length > 0 ? `WHERE ${whereParts.join(" AND ")}` : "";

        const countRows = await sql.query(
            `SELECT COUNT(*) as count FROM videos ${whereClause}`,
            values,
        );
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);

        let orderByCol = "created_at";
        if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";
        else if (sortBy === "likes" || sortBy === "rating") orderByCol = "likes";
        else if (sortBy === "recent") orderByCol = "created_at";
        else if (sortBy === "duration") orderByCol = "mux_duration";

        const offset = (page - 1) * pageSize;

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";

        const dataRows = await sql.query(
            `SELECT * FROM videos ${whereClause} ORDER BY ${safeCol} DESC LIMIT $${paramIdx} OFFSET $${paramIdx + 1}`,
            [...values, pageSize, offset],
        );

        let results = serializeVideoRows(dataRows);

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
, ${userId}), dislikes = dislikes + 1, updated_at = NOW() WHERE id = ${video.id}`;
                dislikesDelta = 1;
                if (hasLiked) {
                    await sql`UPDATE videos SET user_likes = JSON_REMOVE(user_likes, JSON_UNQUOTE(JSON_SEARCH(user_likes, 'one', ${userId}))), likes = likes - 1, updated_at = NOW() WHERE id = ${video.id}`;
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
        const rows = await sql`SELECT * FROM videos WHERE id = ${id} LIMIT 1`;
        if (rows.length === 0) return null;
        return serializeVideoRow(rows[0]);
    }

    static async deleteVideo(videoId: string): Promise<boolean> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) return false;
        await sql`DELETE FROM videos WHERE id = ${video.id}`;
        return true;
    }

    static async getVideoCount(): Promise<number> {
        const rows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        return Number(rows[0].count);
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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            })
            .slice(0, limit);
    }

    static async getRelatedVideos(currentVideoId: string, limit = 10): Promise<Video[]> {
        const currentVideo = await this.findByVideoId(currentVideoId);
        if (!currentVideo) return [];

        const relatedVideosMap = new Map<string, { video: Video; score: number }>();

        if (currentVideo.categories && currentVideo.categories.length > 0) {
                for (const category of currentVideo.categories.slice(0, 3)) {
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(categories, ${JSON.stringify(category)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
                const rows = await sql`
                    SELECT * FROM videos
                    WHERE JSON_CONTAINS(pornstars, ${JSON.stringify(pornstar)}) AND mux_status = 'ready' AND video_id != ${currentVideoId}
                    LIMIT ${limit}
                `;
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
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${categories[0]} = ANY(categories) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async getVideosBySamePornstar(
        pornstars: string[],
        excludeVideoId: string,
        limit = 10,
    ): Promise<Video[]> {
        if (!pornstars || pornstars.length === 0) return [];
        const rows = await sql`
            SELECT * FROM videos
            WHERE ${pornstars[0]} = ANY(pornstars) AND mux_status = 'ready' AND video_id != ${excludeVideoId}
            LIMIT ${limit}
        `;
        return serializeVideoRows(rows);
    }

    static async bulkUpdateVideoCategories(): Promise<{ updated: number; errors: number }> {
        const rows = await sql`SELECT id, categories FROM videos`;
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
                    await sql`
                        UPDATE videos
                        SET categories = ${[...new Set(newCategories)]}, updated_at = NOW()
                        WHERE id = ${row.id}
                    `;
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
            sortBy?: "createdAt" | "views" | "likes" | "title" | "muxDuration" | "commentCount" | "rating" | "popularity";
            sortOrder?: "asc" | "desc";
        };
    }): Promise<PaginatedPageResult<Video>> {
        const { page = 1, pageSize = 20, sortBy = "createdAt", sortOrder = "desc" } = params;

        const countRows = await sql`SELECT COUNT(*) as count FROM videos WHERE mux_status = 'ready'`;
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);
        const offset = (page - 1) * pageSize;

        let orderByCol = "created_at";
        if (sortBy === "likes") orderByCol = "likes";
        else if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";
        const safeDir = sortOrder === "asc" ? "ASC" : "DESC";

        const rows = await sql.query(
            `SELECT * FROM videos WHERE mux_status = 'ready' ORDER BY ${safeCol} ${safeDir} LIMIT $1 OFFSET $2`,
            [pageSize, offset],
        );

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
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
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
        sortBy?: "relevance" | "views" | "likes" | "recent" | "duration" | "comments" | "rating" | "popularity";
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

        const whereParts: string[] = [];
        const values: any[] = [];
        let paramIdx = 1;

        if (category) {
            whereParts.push(`categories = ANY($${paramIdx}::text[])`);
            values.push([category]);
            paramIdx++;
        }
        if (pornstar) {
            whereParts.push(`pornstars = ANY($${paramIdx}::text[])`);
            values.push([pornstar]);
            paramIdx++;
        }
        whereParts.push(`mux_status = 'ready'`);

        const whereClause = whereParts.length > 0 ? `WHERE ${whereParts.join(" AND ")}` : "";

        const countRows = await sql.query(
            `SELECT COUNT(*) as count FROM videos ${whereClause}`,
            values,
        );
        const total = Number(countRows[0].count);
        const totalPages = Math.ceil(total / pageSize);

        let orderByCol = "created_at";
        if (sortBy === "views" || sortBy === "popularity") orderByCol = "views";
        else if (sortBy === "likes" || sortBy === "rating") orderByCol = "likes";
        else if (sortBy === "recent") orderByCol = "created_at";
        else if (sortBy === "duration") orderByCol = "mux_duration";

        const offset = (page - 1) * pageSize;

        const safeCol = ["created_at", "views", "likes", "title", "mux_duration"].includes(orderByCol) ? orderByCol : "created_at";

        const dataRows = await sql.query(
            `SELECT * FROM videos ${whereClause} ORDER BY ${safeCol} DESC LIMIT $${paramIdx} OFFSET $${paramIdx + 1}`,
            [...values, pageSize, offset],
        );

        let results = serializeVideoRows(dataRows);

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

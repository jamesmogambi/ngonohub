// lib/video-service.ts
import {adminDb} from "./firebase-admin";
import {FieldValue} from "firebase-admin/firestore";
import {Video, VideoInput} from "@/types/video";
import {serializeFirestoreData} from "@/lib/firebase-serializer";
import {SearchService} from "./search-service";

const videosCollection = adminDb.collection("videos");

// Helper function to serialize a single document
function serializeVideoDoc(doc: any): Video {
    const data = doc.data();
    return serializeFirestoreData({
        id: doc.id,
        ...data,
    });
}

// Helper function to serialize multiple documents
function serializeVideoDocs(docs: any[]): Video[] {
    return docs.map((doc) => serializeVideoDoc(doc));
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

export class VideoService {
    // Create new video
    static async create(videoData: any): Promise<Video> {
        const docRef = await videosCollection.add(videoData);
        const doc = await docRef.get();
        return serializeVideoDoc(doc);
    }

    // Find video by videoId
    static async findByVideoId(videoId: string): Promise<Video | null> {
        const snapshot = await videosCollection.where("videoId", "==", videoId).limit(1).get();

        if (snapshot.empty) return null;

        return serializeVideoDoc(snapshot.docs[0]);
    }

    // Find by Mux Asset ID
    static async findByMuxAssetId(muxAssetId: string): Promise<Video | null> {
        const snapshot = await videosCollection
            .where("muxAssetId", "==", muxAssetId)
            .limit(1)
            .get();

        if (snapshot.empty) return null;

        return serializeVideoDoc(snapshot.docs[0]);
    }

    // Get all videos
    static async getAllVideos(limit = 50): Promise<Video[]> {
        const snapshot = await videosCollection.orderBy("createdAt", "desc").limit(limit).get();

        return serializeVideoDocs(snapshot.docs);
    }

    // Get only READY videos (processed by Mux)
    static async getReadyVideos(limit = 50): Promise<Video[]> {
        const snapshot = await videosCollection
            .where("muxStatus", "==", "ready")
            .orderBy("createdAt", "desc")
            .limit(limit)
            .get();

        return serializeVideoDocs(snapshot.docs);
    }

    // Get all videos for sitemap (no limit)
    static async getAllVideosForSitemap(): Promise<Video[]> {
        const snapshot = await videosCollection
            .where("muxStatus", "==", "ready")
            .orderBy("createdAt", "desc")
            .get();

        return serializeVideoDocs(snapshot.docs);
    }

    // Get videos by category with pagination and sorting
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
        const {
            category,
            page = 1,
            pageSize = 20,
            sortBy = "createdAt",
            sortOrder = "desc",
        } = params;

        // Get total count for this category
        const countSnapshot = await videosCollection
            .where("categories", "array-contains", category)
            .where("muxStatus", "==", "ready")
            .count()
            .get();
        const total = countSnapshot.data().count;
        const totalPages = Math.ceil(total / pageSize);

        // Build query
        let query = videosCollection
            .where("categories", "array-contains", category)
            .where("muxStatus", "==", "ready");

        // Map internal sortBy to Firestore field if necessary
        let firestoreSortBy: string = sortBy;
        if (sortBy === "rating") {
            firestoreSortBy = "likes";
        } else if (sortBy === "popularity") {
            firestoreSortBy = "views";
        }

        query = query.orderBy(firestoreSortBy, sortOrder).limit(pageSize);

        // Apply pagination
        const offset = (page - 1) * pageSize;
        if (offset > 0) {
            const previousPageQuery = await videosCollection
                .where("categories", "array-contains", category)
                .where("muxStatus", "==", "ready")
                .orderBy(firestoreSortBy, sortOrder)
                .limit(offset)
                .get();

            const lastDoc = previousPageQuery.docs[previousPageQuery.docs.length - 1];
            if (lastDoc) {
                query = query.startAfter(lastDoc);
            }
        }

        const snapshot = await query.get();

        return {
            data: serializeVideoDocs(snapshot.docs),
            total,
            totalPages,
            currentPage: page,
            pageSize,
            hasNext: page < totalPages,
            hasPrev: page > 1,
        };
    }

    // Get featured videos (most viewed)
    static async getFeaturedVideos(limit = 10): Promise<Video[]> {
        const snapshot = await videosCollection
            .where("muxStatus", "==", "ready")
            .orderBy("views", "desc")
            .limit(limit)
            .get();

        return serializeVideoDocs(snapshot.docs);
    }

    // Get popular videos (most liked)
    static async getPopularVideos(limit = 10): Promise<Video[]> {
        const snapshot = await videosCollection
            .where("muxStatus", "==", "ready")
            .orderBy("likes", "desc")
            .limit(limit)
            .get();

        return serializeVideoDocs(snapshot.docs);
    }

    // Get videos by pornstar
    static async getVideosByPornstar(pornstar: string, limit = 20): Promise<Video[]> {
        const snapshot = await videosCollection
            .where("pornstars", "array-contains", pornstar)
            .where("muxStatus", "==", "ready")
            .orderBy("createdAt", "desc")
            .limit(limit)
            .get();

        return serializeVideoDocs(snapshot.docs);
    }

    // Update Mux data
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
            muxMaxFrameRate?: string;
            muxVideoCodec?: string;
            muxAudioCodec?: string;
            muxAudioChannels?: number;
            muxVideoBitrate?: number;
            muxAudioBitrate?: number;
            muxFileSize?: number;
            muxError?: string;
        },
    ): Promise<void> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) {
            throw new Error(`Video not found: ${videoId}`);
        }

        const updateData: any = {
            updatedAt: FieldValue.serverTimestamp(),
        };

        // Add all provided fields
        if (muxData.muxAssetId !== undefined) updateData.muxAssetId = muxData.muxAssetId;
        if (muxData.muxPlaybackId !== undefined) updateData.muxPlaybackId = muxData.muxPlaybackId;
        if (muxData.muxStatus !== undefined) updateData.muxStatus = muxData.muxStatus;
        if (muxData.muxResolution !== undefined) updateData.muxResolution = muxData.muxResolution;
        if (muxData.muxAspectRatio !== undefined)
            updateData.muxAspectRatio = muxData.muxAspectRatio;
        if (muxData.muxDuration !== undefined) updateData.muxDuration = muxData.muxDuration;
        if (muxData.thumbnail !== undefined) updateData.thumbnail = muxData.thumbnail;
        if (muxData.muxMaxFrameRate !== undefined)
            updateData.muxMaxFrameRate = muxData.muxMaxFrameRate;
        if (muxData.muxVideoCodec !== undefined) updateData.muxVideoCodec = muxData.muxVideoCodec;
        if (muxData.muxAudioCodec !== undefined) updateData.muxAudioCodec = muxData.muxAudioCodec;
        if (muxData.muxAudioChannels !== undefined)
            updateData.muxAudioChannels = muxData.muxAudioChannels;
        if (muxData.muxVideoBitrate !== undefined)
            updateData.muxVideoBitrate = muxData.muxVideoBitrate;
        if (muxData.muxAudioBitrate !== undefined)
            updateData.muxAudioBitrate = muxData.muxAudioBitrate;
        if (muxData.muxFileSize !== undefined) updateData.muxFileSize = muxData.muxFileSize;
        if (muxData.muxError !== undefined) updateData.muxError = muxData.muxError;

        await videosCollection.doc(video.id).update(updateData);
    }

    // Update video views
    static async incrementViews(videoId: string): Promise<void> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) return;

        await videosCollection.doc(video.id).update({
            views: FieldValue.increment(1),
            updatedAt: FieldValue.serverTimestamp(),
        });
    }

    // Update video likes and dislikes
    static async handleLikeOrDislike(videoId: string, userId: string, action: "like" | "dislike"): Promise<{
        success: boolean;
        message: string;
        likes: number;
        dislikes: number;
    }> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) {
            return {success: false, message: "Video not found", likes: 0, dislikes: 0};
        }

        const userLikes = video.userLikes || [];
        const userDislikes = video.userDislikes || [];

        const hasLiked = userLikes.includes(userId);
        const hasDisliked = userDislikes.includes(userId);

        let likesDelta = 0;
        let dislikesDelta = 0;
        let updateData: any = {
            updatedAt: FieldValue.serverTimestamp(),
        };

        if (action === "like") {
            if (hasLiked) {
                // Unlike
                likesDelta = -1;
                updateData.userLikes = FieldValue.arrayRemove(userId);
            } else {
                // Like
                likesDelta = 1;
                updateData.userLikes = FieldValue.arrayUnion(userId);
                if (hasDisliked) {
                    // Remove dislike if it exists
                    dislikesDelta = -1;
                    updateData.userDislikes = FieldValue.arrayRemove(userId);
                }
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                // Undislike
                dislikesDelta = -1;
                updateData.userDislikes = FieldValue.arrayRemove(userId);
            } else {
                // Dislike
                dislikesDelta = 1;
                updateData.userDislikes = FieldValue.arrayUnion(userId);
                if (hasLiked) {
                    // Remove like if it exists
                    likesDelta = -1;
                    updateData.userLikes = FieldValue.arrayRemove(userId);
                }
            }
        }

        if (likesDelta !== 0) {
            updateData.likes = FieldValue.increment(likesDelta);
        }
        if (dislikesDelta !== 0) {
            updateData.dislikes = FieldValue.increment(dislikesDelta);
        }

        await videosCollection.doc(video.id).update(updateData);

        // Fetch updated counts (approximately, since increment is pending in firestore but we can estimate)
        // Better to return the new state
        return {
            success: true,
            message: `Video ${action}d successfully`,
            likes: (video.likes || 0) + likesDelta,
            dislikes: (video.dislikes || 0) + dislikesDelta,
        };
    }

    // Get video by Firestore document ID
    static async getVideoById(id: string): Promise<Video | null> {
        const doc = await videosCollection.doc(id).get();
        if (!doc.exists) return null;

        return serializeVideoDoc(doc);
    }

    // Delete video
    static async deleteVideo(videoId: string): Promise<boolean> {
        const video = await this.findByVideoId(videoId);
        if (!video || !video.id) return false;

        await videosCollection.doc(video.id).delete();
        return true;
    }

    // Get video count
    static async getVideoCount(): Promise<number> {
        const snapshot = await videosCollection.where("muxStatus", "==", "ready").count().get();
        return snapshot.data().count;
    }

    // Search videos: case-insensitive, substring match across title, tags, categories & pornstars
    static async searchVideos(searchTerm: string, limit = 20): Promise<Video[]> {
        if (!searchTerm || searchTerm.trim() === "") {
            return [];
        }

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

    // Relevance score for a lowercased search term (higher = better match)
    private static getSearchScore(video: Video, term: string): number {
        let score = 0;
        if ((video.title || "").toLowerCase().includes(term)) score += 100;
        if (video.tags?.some((t) => t.toLowerCase().includes(term))) score += 10;
        if (video.categories?.some((c) => c.toLowerCase().includes(term))) score += 10;
        if (video.pornstars?.some((p) => p.toLowerCase().includes(term))) score += 10;
        return score;
    }

    // Get related videos based on current video
    static async getRelatedVideos(currentVideoId: string, limit = 10): Promise<Video[]> {
        // First, get the current video to extract categories and pornstars
        const currentVideo = await this.findByVideoId(currentVideoId);

        if (!currentVideo) {
            return [];
        }

        // Build query for related videos
        // Strategy: Find videos that share categories OR pornstars with the current video
        // Exclude the current video itself

        const relatedVideosMap = new Map<string, { video: Video; score: number }>();

        // Query 1: Videos with same categories
        if (currentVideo.categories && currentVideo.categories.length > 0) {
            for (const category of currentVideo.categories.slice(0, 3)) {
                // Limit to first 3 categories
                const categoryVideos = await videosCollection
                    .where("categories", "array-contains", category)
                    .where("muxStatus", "==", "ready")
                    .where("videoId", "!=", currentVideoId)
                    .limit(limit)
                    .get();

                for (const doc of categoryVideos.docs) {
                    const video = serializeVideoDoc(doc);
                    const existing = relatedVideosMap.get(video.videoId);
                    if (existing) {
                        existing.score += 2; // Higher score for category match
                    } else {
                        relatedVideosMap.set(video.videoId, {video, score: 2});
                    }
                }
            }
        }

        // Query 2: Videos with same pornstars
        if (currentVideo.pornstars && currentVideo.pornstars.length > 0) {
            for (const pornstar of currentVideo.pornstars.slice(0, 3)) {
                const pornstarVideos = await videosCollection
                    .where("pornstars", "array-contains", pornstar)
                    .where("muxStatus", "==", "ready")
                    .where("videoId", "!=", currentVideoId)
                    .limit(limit)
                    .get();

                for (const doc of pornstarVideos.docs) {
                    const video = serializeVideoDoc(doc);
                    const existing = relatedVideosMap.get(video.videoId);
                    if (existing) {
                        existing.score += 3; // Higher score for pornstar match
                    } else {
                        relatedVideosMap.set(video.videoId, {video, score: 3});
                    }
                }
            }
        }

        // Query 3: Fallback - Get recent videos if not enough related videos
        if (relatedVideosMap.size < limit) {
            const remainingCount = limit - relatedVideosMap.size;
            const recentVideos = await this.getReadyVideos(remainingCount + 5);

            for (const video of recentVideos) {
                if (video.videoId !== currentVideoId && !relatedVideosMap.has(video.videoId)) {
                    relatedVideosMap.set(video.videoId, {video, score: 1});
                }
            }
        }

        // Convert map to array, sort by score, and return top results
        const relatedVideos = Array.from(relatedVideosMap.values())
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map((item) => item.video);

        return relatedVideos;
    }

    // Simplified: Get videos by same categories
    static async getVideosBySameCategories(
        categories: string[],
        excludeVideoId: string,
        limit = 10,
    ): Promise<Video[]> {
        if (!categories || categories.length === 0) {
            return [];
        }

        // Use the first category for the query
        const snapshot = await videosCollection
            .where("categories", "array-contains", categories[0])
            .where("muxStatus", "==", "ready")
            .where("videoId", "!=", excludeVideoId)
            .limit(limit)
            .get();

        return serializeVideoDocs(snapshot.docs);
    }

    // Get videos by same pornstar
    static async getVideosBySamePornstar(
        pornstars: string[],
        excludeVideoId: string,
        limit = 10,
    ): Promise<Video[]> {
        if (!pornstars || pornstars.length === 0) {
            return [];
        }

        const snapshot = await videosCollection
            .where("pornstars", "array-contains", pornstars[0])
            .where("muxStatus", "==", "ready")
            .where("videoId", "!=", excludeVideoId)
            .limit(limit)
            .get();

        return serializeVideoDocs(snapshot.docs);
    }

    // Bulk update categories: add 'African' to all videos, add 'Kenyan' to videos with 'Ebony'
    static async bulkUpdateVideoCategories(): Promise<{ updated: number; errors: number }> {
        const snapshot = await videosCollection.get();
        const docs = snapshot.docs;
        let updated = 0;
        let errors = 0;

        for (let i = 0; i < docs.length; i += 500) {
            const batch = adminDb.batch();
            const chunk = docs.slice(i, i + 500);

            for (const doc of chunk) {
                const data = doc.data();
                const categories = data.categories || [];
                const newCategories = new Set(categories);

                newCategories.add("African");

                if (categories.includes("Ebony")) {
                    newCategories.add("Kenyan");
                }

                const updatedCategories = Array.from(newCategories);

                batch.update(doc.ref, {
                    categories: updatedCategories,
                    updatedAt: FieldValue.serverTimestamp(),
                });
                updated++;
            }

            try {
                await batch.commit();
            } catch (err) {
                console.error("Error committing batch starting at index", i, err);
                errors += chunk.length;
            }
        }

        return { updated, errors };
    }

    // Get recommended videos based on user's watch history
    static async getRecommendedVideos(userId: string, limit = 10): Promise<Video[]> {
        // This would require user watch history in Firestore
        // For now, fallback to featured videos
        return this.getFeaturedVideos(limit);
    }

    // Get videos with pagination and sorting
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
        const {page = 1, pageSize = 20, sortBy = "createdAt", sortOrder = "desc"} = params;

        // Get total count
        const countSnapshot = await videosCollection
            .where("muxStatus", "==", "ready")
            .count()
            .get();
        const total = countSnapshot.data().count;
        const totalPages = Math.ceil(total / pageSize);

        // Build query
        let query = videosCollection.where("muxStatus", "==", "ready");

        // Map internal sortBy to Firestore field if necessary
        let firestoreSortBy: string = sortBy;
        if (sortBy === "rating") {
            // In Firestore, we sort by 'likes' as the representative for rating
            firestoreSortBy = "likes";
        } else if (sortBy === "popularity") {
            // Popularity maps to views
            firestoreSortBy = "views";
        }

        query = query.orderBy(firestoreSortBy, sortOrder).limit(pageSize);

        // Apply pagination
        const offset = (page - 1) * pageSize;
        if (offset > 0) {
            const previousPageQuery = await videosCollection
                .where("muxStatus", "==", "ready")
                .orderBy(firestoreSortBy, sortOrder)
                .limit(offset)
                .get();

            const lastDoc = previousPageQuery.docs[previousPageQuery.docs.length - 1];
            if (lastDoc) {
                query = query.startAfter(lastDoc);
            }
        }

        const snapshot = await query.get();

        return {
            data: serializeVideoDocs(snapshot.docs),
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
                searchTime: (Date.now() - startTime) / 1000,
            };
        }

        const term = searchTerm.toLowerCase();

        // Fetch all ready videos and filter case-insensitively in memory.
        // (Dataset is small. Firestore can't do case-insensitive or substring
        //  queries natively, so a range on `title` misses lowercase/mid-word terms.)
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

        // Calculate offset
        const offset = (page - 1) * pageSize;
        const results = matches.slice(offset, offset + pageSize);
        const endTime = Date.now();

        // Track search term (fire and forget)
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
            searchTime: (endTime - startTime) / 1000,
        };
    }

    // Advanced search with page-based pagination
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
        const {query, category, pornstar, sortBy = "relevance", page = 1, pageSize = 20} = params;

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

        // Build base query for count
        let countQuery: any = videosCollection;
        let dataQuery: any = videosCollection;

        if (category) {
            countQuery = countQuery.where("categories", "array-contains", category);
            dataQuery = dataQuery.where("categories", "array-contains", category);
        }

        if (pornstar) {
            countQuery = countQuery.where("pornstars", "array-contains", pornstar);
            dataQuery = dataQuery.where("pornstars", "array-contains", pornstar);
        }

        countQuery = countQuery.where("muxStatus", "==", "ready");
        dataQuery = dataQuery.where("muxStatus", "==", "ready");

        // Add text search
        const endTerm = query + "\uf8ff";
        countQuery = countQuery.where("title", ">=", query).where("title", "<=", endTerm);

        dataQuery = dataQuery.where("title", ">=", query).where("title", "<=", endTerm);

        // Get total count
        const countSnapshot = await countQuery.count().get();
        const total = countSnapshot.data().count;
        const totalPages = Math.ceil(total / pageSize);

        // Apply sorting
        if (sortBy === "views" || sortBy === "popularity") {
            dataQuery = dataQuery.orderBy("views", "desc");
        } else if (sortBy === "likes") {
            dataQuery = dataQuery.orderBy("likes", "desc");
        } else if (sortBy === "recent") {
            dataQuery = dataQuery.orderBy("createdAt", "desc");
        } else if (sortBy === "duration") {
            dataQuery = dataQuery.orderBy("muxDuration", "desc");
        } else if (sortBy === "comments") {
            dataQuery = dataQuery.orderBy("commentCount", "desc");
        } else if (sortBy === "rating") {
            // Use 'likes' as the metric for rating since Firestore doesn't support complex sorting on calculated fields
            dataQuery = dataQuery.orderBy("likes", "desc");
        } else {
            dataQuery = dataQuery.orderBy("title");
        }

        // Apply pagination
        const offset = (page - 1) * pageSize;
        dataQuery = dataQuery.limit(pageSize);

        if (offset > 0) {
            const previousPageQuery = await dataQuery.limit(offset).get();
            const lastDoc = previousPageQuery.docs[previousPageQuery.docs.length - 1];
            if (lastDoc) {
                dataQuery = dataQuery.startAfter(lastDoc);
            }
        }

        const snapshot = await dataQuery.get();
        const endTime = Date.now();

        // Track search term (fire and forget)
        if (page === 1) {
            SearchService.trackSearchTerm(query).catch((err) =>
                console.error("Error tracking search term:", err),
            );
        }

        let results = serializeVideoDocs(snapshot.docs);

        // For relevance sorting on first page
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
            searchTime: (endTime - startTime) / 1000,
        };
    }
}

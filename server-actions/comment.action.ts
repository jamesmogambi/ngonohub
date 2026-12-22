// server-actions/comment.action.ts
// Data fetching backed by MongoDB (replaces MySQL).
"use server";

import { getDatabase } from "@/lib/mongodb";
import { COMMENT_COLLECTION } from "@/lib/schemas";
import { revalidatePath, revalidateTag } from "next/cache";

// ==========================================
// READ OPERATIONS
// ==========================================

export async function getComments(videoId: string) {
    try {
        const db = (await getDatabase()) as any;
        const docs = await db
            .collection(COMMENT_COLLECTION)
            .find({ videoId })
            .sort({ createdAt: -1 })
            .toArray();

        const comments = docs.map((doc: any) => ({
            _id: doc._id,
            id: doc._id,
            userId: doc.userId,
            videoId: doc.videoId,
            text: doc.text,
            likes: doc.likes || [],
            dislikes: doc.dislikes || [],
            createdAt: doc.createdAt,
            updatedAt: doc.updatedAt,
        }));

        return { success: true, comments };
    } catch (error: any) {
        console.error("Error getting comments:", error);
        return {
            success: false,
            error: error.message || "Failed to fetch comments",
        };
    }
}

// ==========================================
// WRITE OPERATIONS - Never cached
// ==========================================

export async function addComment({
    videoId,
    userId,
    comment,
}: {
    videoId: string;
    userId: string;
    comment: string;
}) {
    try {
        if (!videoId || !userId || !comment) {
            return { success: false, error: "Missing required fields" };
        }

        const id = crypto.randomUUID();
        const now = new Date().toISOString();

        const db = (await getDatabase()) as any;
        await db.collection(COMMENT_COLLECTION).insertOne({
            _id: id,
            userId,
            videoId,
            text: comment,
            likes: [],
            dislikes: [],
            createdAt: now,
            updatedAt: now,
        });

        revalidateTag("video-comments");
        revalidateTag("video-by-id");
        revalidatePath(`/video/${videoId}`);

        return { success: true, message: "Comment added successfully" };
    } catch (error: any) {
        console.error("Error adding comment:", error);
        return { success: false, error: error.message || "Failed to add comment" };
    }
}

export async function addLikeOrDislikeToComment({
    commentId,
    userId,
    action,
}: {
    commentId: string;
    userId: string;
    action: "like" | "dislike";
}) {
    try {
        if (!commentId || !userId) {
            return { success: false, error: "Missing required fields" };
        }

        const db = (await getDatabase()) as any;
        const comment = await db
            .collection(COMMENT_COLLECTION)
            .findOne({ _id: commentId });

        if (!comment) {
            return { success: false, error: "Comment not found" };
        }

        const likes: string[] = comment.likes || [];
        const dislikes: string[] = comment.dislikes || [];
        const videoId = comment.videoId;

        const hasLiked = likes.includes(userId);
        const hasDisliked = dislikes.includes(userId);

        if (action === "like") {
            if (hasLiked) {
                await db
                    .collection(COMMENT_COLLECTION)
                    .updateOne({ _id: commentId }, { $pull: { likes: userId } });
            } else {
                if (hasDisliked) {
                    await db
                        .collection(COMMENT_COLLECTION)
                        .updateOne({ _id: commentId }, { $pull: { dislikes: userId } });
                }
                await db
                    .collection(COMMENT_COLLECTION)
                    .updateOne({ _id: commentId }, { $push: { likes: userId } });
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                await db
                    .collection(COMMENT_COLLECTION)
                    .updateOne({ _id: commentId }, { $pull: { dislikes: userId } });
            } else {
                if (hasLiked) {
                    await db
                        .collection(COMMENT_COLLECTION)
                        .updateOne({ _id: commentId }, { $pull: { likes: userId } });
                }
                await db
                    .collection(COMMENT_COLLECTION)
                    .updateOne({ _id: commentId }, { $push: { dislikes: userId } });
            }
        }

        if (videoId) {
            revalidateTag("video-comments");
            revalidatePath(`/video/${videoId}`);
        }

        const updated = await db
            .collection(COMMENT_COLLECTION)
            .findOne({ _id: commentId });

        return {
            success: true,
            updatedComment: {
                ...updated,
                likes: updated?.likes || [],
                dislikes: updated?.dislikes || [],
                createdAt: updated?.createdAt,
                updatedAt: updated?.updatedAt,
            },
        };
    } catch (error: any) {
        console.error("Error adding like/dislike to comment:", error);
        return {
            success: false,
            error: error.message || "Failed to update comment",
        };
    }
}

export async function revalidateCommentCaches(videoId?: string) {
    revalidateTag("video-comments");
    if (videoId) {
        revalidateTag("video-by-id");
        revalidatePath(`/video/${videoId}`);
    }
}

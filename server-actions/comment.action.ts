// server-actions/comment.action.ts
"use server";

import { adminDb } from "@/lib/firebase-admin";
import { FieldValue } from "firebase-admin/firestore";
import { revalidatePath, revalidateTag } from "next/cache";
import { unstable_cache } from "next/cache";

// ==========================================
// READ OPERATIONS - Cached
// ==========================================

// Get comments for a video - Cache for 7 days
export const getComments = unstable_cache(
    async (videoId: string) => {
        try {
            const snapshot = await adminDb
                .collection("comments")
                .where("videoId", "==", videoId)
                .orderBy("createdAt", "desc")
                .get();

            const comments = snapshot.docs.map((doc) => {
                const data = doc.data();
                return {
                    _id: doc.id,
                    ...data,
                    createdAt:
                        data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
                    updatedAt:
                        data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
                };
            }) as IComment[];

            return { success: true, comments };
        } catch (error: any) {
            console.error("Error getting comments:", error);
            return {
                success: false,
                error: error.message || "Failed to fetch comments",
            };
        }
    },
    ["video-comments"],
    { revalidate: 604800 }, // 7 days
);

// ==========================================
// WRITE OPERATIONS - Never cached
// ==========================================

// Add comment - Invalidates comments cache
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

        const commentData = {
            videoId,
            userId,
            text: comment,
            likes: [],
            dislikes: [],
            createdAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
        };

        // Add to comments collection
        const commentRef = await adminDb.collection("comments").add(commentData);

        // Update video document with comment ID
        const videoSnapshot = await adminDb
            .collection("videos")
            .where("videoId", "==", videoId)
            .limit(1)
            .get();

        if (!videoSnapshot.empty) {
            const videoDoc = videoSnapshot.docs[0];
            await videoDoc.ref.update({
                comments: FieldValue.arrayUnion(commentRef.id),
            });
        }

        // Invalidate caches
        revalidateTag("video-comments");
        revalidateTag("video-by-id");
        revalidatePath(`/video/${videoId}`);

        return { success: true, message: "Comment added successfully" };
    } catch (error: any) {
        console.error("Error adding comment:", error);
        return { success: false, error: error.message || "Failed to add comment" };
    }
}

// Add like/dislike to comment - Invalidates comments cache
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

        const commentRef = adminDb.collection("comments").doc(commentId);
        const commentDoc = await commentRef.get();

        if (!commentDoc.exists) {
            return { success: false, error: "Comment not found" };
        }

        const data = commentDoc.data();
        if (!data) return { success: false, error: "Comment data is empty" };

        const likes = data.likes || [];
        const dislikes = data.dislikes || [];

        const hasLiked = likes.includes(userId);
        const hasDisliked = dislikes.includes(userId);

        if (action === "like") {
            if (hasLiked) {
                // If already liked, remove like (toggle off)
                await commentRef.update({
                    likes: FieldValue.arrayRemove(userId),
                });
            } else {
                // If disliked, remove dislike first
                if (hasDisliked) {
                    await commentRef.update({
                        dislikes: FieldValue.arrayRemove(userId),
                    });
                }
                // Add like
                await commentRef.update({
                    likes: FieldValue.arrayUnion(userId),
                });
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                // If already disliked, remove dislike (toggle off)
                await commentRef.update({
                    dislikes: FieldValue.arrayRemove(userId),
                });
            } else {
                // If liked, remove like first
                if (hasLiked) {
                    await commentRef.update({
                        likes: FieldValue.arrayRemove(userId),
                    });
                }
                // Add dislike
                await commentRef.update({
                    dislikes: FieldValue.arrayUnion(userId),
                });
            }
        }

        const updatedDoc = await commentRef.get();
        const updatedData = updatedDoc.data()!;

        // Invalidate comments cache to reflect like/dislike changes
        const videoId = updatedData.videoId;
        if (videoId) {
            revalidateTag("video-comments");
            revalidatePath(`/video/${videoId}`);
        }

        return {
            success: true,
            updatedComment: {
                ...updatedData,
                _id: updatedDoc.id,
                likes: updatedData.likes || [],
                dislikes: updatedData.dislikes || [],
                createdAt:
                    updatedData.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
                updatedAt:
                    updatedData.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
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

// Optional: Bulk invalidate all caches
export async function revalidateCommentCaches(videoId?: string) {
    revalidateTag("video-comments");
    if (videoId) {
        revalidateTag("video-by-id");
        revalidatePath(`/video/${videoId}`);
    }
}

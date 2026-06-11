// server-actions/comment.action.ts
"use server";

import {adminDb} from "@/lib/firebase-admin";
import {FieldValue} from "firebase-admin/firestore";
import {revalidatePath} from "next/cache";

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
            return {success: false, error: "Missing required fields"};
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

        // Optional: Update video document with comment ID if you want to keep a list
        // However, usually it's better to just query the comments collection by videoId.
        // Given the existing IVideo has comments: string[], let's update it.
        const videoSnapshot = await adminDb.collection("videos")
            .where("videoId", "==", videoId)
            .limit(1)
            .get();

        if (!videoSnapshot.empty) {
            const videoDoc = videoSnapshot.docs[0];
            await videoDoc.ref.update({
                comments: FieldValue.arrayUnion(commentRef.id)
            });
        }

        revalidatePath(`/video/${videoId}`);
        return {success: true, message: "Comment added successfully"};
    } catch (error: any) {
        console.error("Error adding comment:", error);
        return {success: false, error: error.message || "Failed to add comment"};
    }
}

export async function getComments(videoId: string) {
    try {
        const snapshot = await adminDb.collection("comments")
            .where("videoId", "==", videoId)
            .orderBy("createdAt", "desc")
            .get();

        const comments = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                _id: doc.id,
                ...data,
                createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
                updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
            };
        }) as IComment[];

        return {success: true, comments};
    } catch (error: any) {
        console.error("Error getting comments:", error);
        return {success: false, error: error.message || "Failed to fetch comments"};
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
            return {success: false, error: "Missing required fields"};
        }

        const commentRef = adminDb.collection("comments").doc(commentId);
        const commentDoc = await commentRef.get();

        if (!commentDoc.exists) {
            return {success: false, error: "Comment not found"};
        }

        const data = commentDoc.data();
        if (!data) return {success: false, error: "Comment data is empty"};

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

        return {
            success: true,
            updatedComment: {
                ...updatedData,
                _id: updatedDoc.id,
                likes: updatedData.likes || [],
                dislikes: updatedData.dislikes || [],
                createdAt: updatedData.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
                updatedAt: updatedData.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
            },
        };
    } catch (error: any) {
        console.error("Error adding like/dislike to comment:", error);
        return {success: false, error: error.message || "Failed to update comment"};
    }
}

// server-actions/comment.action.ts
"use server";

import { sql } from "@/lib/db";
import { revalidatePath, revalidateTag } from "next/cache";
import { unstable_cache } from "next/cache";

// ==========================================
// READ OPERATIONS - Cached
// ==========================================

export const getComments = unstable_cache(
    async (videoId: string) => {
        try {
            const rows = await sql`
                SELECT id, user_id AS "userId", video_id AS "videoId", text, likes, dislikes, created_at AS "createdAt", updated_at AS "updatedAt"
                FROM comments
                WHERE video_id = ${videoId}
                ORDER BY created_at DESC
            `;

            const comments = rows.map((row) => ({
                _id: row.id,
                id: row.id,
                userId: row.userId,
                videoId: row.videoId,
                text: row.text,
                likes: row.likes || [],
                dislikes: row.dislikes || [],
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
            }));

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
    { revalidate: 604800 },
);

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

        await sql`
            INSERT INTO comments (id, user_id, video_id, text, likes, dislikes, created_at, updated_at)
            VALUES (${id}, ${userId}, ${videoId}, ${comment}, '[]', '[]', ${now}, ${now})
        `;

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

        const result = await sql`SELECT likes, dislikes, video_id AS "videoId" FROM comments WHERE id = ${commentId}`;

        if (result.length === 0) {
            return { success: false, error: "Comment not found" };
        }

        const comment = result[0];
        const likes: string[] = comment.likes || [];
        const dislikes: string[] = comment.dislikes || [];
        const videoId = comment.videoId;

        const hasLiked = likes.includes(userId);
        const hasDisliked = dislikes.includes(userId);

        if (action === "like") {
            if (hasLiked) {
                await sql`UPDATE comments SET likes = JSON_REMOVE(likes, JSON_UNQUOTE(JSON_SEARCH(likes, 'one', ${userId}))) WHERE id = ${commentId}`;
            } else {
                if (hasDisliked) {
                    await sql`UPDATE comments SET dislikes = JSON_REMOVE(dislikes, JSON_UNQUOTE(JSON_SEARCH(dislikes, 'one', ${userId}))) WHERE id = ${commentId}`;
                }
                await sql`UPDATE comments SET likes = JSON_ARRAY_APPEND(likes, ' WHERE id = ${commentId}`;
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                await sql`UPDATE comments SET dislikes = JSON_REMOVE(dislikes, JSON_UNQUOTE(JSON_SEARCH(dislikes, 'one', ${userId}))) WHERE id = ${commentId}`;
            } else {
                if (hasLiked) {
                    await sql`UPDATE comments SET likes = JSON_REMOVE(likes, JSON_UNQUOTE(JSON_SEARCH(likes, 'one', ${userId}))) WHERE id = ${commentId}`;
                }
                await sql`UPDATE comments SET dislikes = JSON_ARRAY_APPEND(dislikes, ' WHERE id = ${commentId}`;
            }
        }

        if (videoId) {
            revalidateTag("video-comments");
            revalidatePath(`/video/${videoId}`);
        }

        const updated = await sql`SELECT id, user_id AS "userId", video_id AS "videoId", text, likes, dislikes, created_at AS "createdAt", updated_at AS "updatedAt" FROM comments WHERE id = ${commentId}`;
        const updatedComment = updated[0];

        return {
            success: true,
            updatedComment: {
                ...updatedComment,
                likes: updatedComment.likes || [],
                dislikes: updatedComment.dislikes || [],
                createdAt: updatedComment.createdAt,
                updatedAt: updatedComment.updatedAt,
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
, ${userId}) WHERE id = ${commentId}`;
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                await sql`UPDATE comments SET dislikes = JSON_REMOVE(dislikes, JSON_UNQUOTE(JSON_SEARCH(dislikes, 'one', ${userId}))) WHERE id = ${commentId}`;
            } else {
                if (hasLiked) {
                    await sql`UPDATE comments SET likes = JSON_REMOVE(likes, JSON_UNQUOTE(JSON_SEARCH(likes, 'one', ${userId}))) WHERE id = ${commentId}`;
                }
                await sql`UPDATE comments SET dislikes = array_append(dislikes, ${userId}) WHERE id = ${commentId}`;
            }
        }

        if (videoId) {
            revalidateTag("video-comments");
            revalidatePath(`/video/${videoId}`);
        }

        const updated = await sql`SELECT id, user_id AS "userId", video_id AS "videoId", text, likes, dislikes, created_at AS "createdAt", updated_at AS "updatedAt" FROM comments WHERE id = ${commentId}`;
        const updatedComment = updated[0];

        return {
            success: true,
            updatedComment: {
                ...updatedComment,
                likes: updatedComment.likes || [],
                dislikes: updatedComment.dislikes || [],
                createdAt: updatedComment.createdAt,
                updatedAt: updatedComment.updatedAt,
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
, ${userId}) WHERE id = ${commentId}`;
            }
        }

        if (videoId) {
            revalidateTag("video-comments");
            revalidatePath(`/video/${videoId}`);
        }

        const updated = await sql`SELECT id, user_id AS "userId", video_id AS "videoId", text, likes, dislikes, created_at AS "createdAt", updated_at AS "updatedAt" FROM comments WHERE id = ${commentId}`;
        const updatedComment = updated[0];

        return {
            success: true,
            updatedComment: {
                ...updatedComment,
                likes: updatedComment.likes || [],
                dislikes: updatedComment.dislikes || [],
                createdAt: updatedComment.createdAt,
                updatedAt: updatedComment.updatedAt,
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
, ${userId}) WHERE id = ${commentId}`;
            }
        } else if (action === "dislike") {
            if (hasDisliked) {
                await sql`UPDATE comments SET dislikes = JSON_REMOVE(dislikes, JSON_UNQUOTE(JSON_SEARCH(dislikes, 'one', ${userId}))) WHERE id = ${commentId}`;
            } else {
                if (hasLiked) {
                    await sql`UPDATE comments SET likes = JSON_REMOVE(likes, JSON_UNQUOTE(JSON_SEARCH(likes, 'one', ${userId}))) WHERE id = ${commentId}`;
                }
                await sql`UPDATE comments SET dislikes = JSON_ARRAY_APPEND(dislikes, ' WHERE id = ${commentId}`;
            }
        }

        if (videoId) {
            revalidateTag("video-comments");
            revalidatePath(`/video/${videoId}`);
        }

        const updated = await sql`SELECT id, user_id AS "userId", video_id AS "videoId", text, likes, dislikes, created_at AS "createdAt", updated_at AS "updatedAt" FROM comments WHERE id = ${commentId}`;
        const updatedComment = updated[0];

        return {
            success: true,
            updatedComment: {
                ...updatedComment,
                likes: updatedComment.likes || [],
                dislikes: updatedComment.dislikes || [],
                createdAt: updatedComment.createdAt,
                updatedAt: updatedComment.updatedAt,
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
, ${userId}) WHERE id = ${commentId}`;
            }
        }

        if (videoId) {
            revalidateTag("video-comments");
            revalidatePath(`/video/${videoId}`);
        }

        const updated = await sql`SELECT id, user_id AS "userId", video_id AS "videoId", text, likes, dislikes, created_at AS "createdAt", updated_at AS "updatedAt" FROM comments WHERE id = ${commentId}`;
        const updatedComment = updated[0];

        return {
            success: true,
            updatedComment: {
                ...updatedComment,
                likes: updatedComment.likes || [],
                dislikes: updatedComment.dislikes || [],
                createdAt: updatedComment.createdAt,
                updatedAt: updatedComment.updatedAt,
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

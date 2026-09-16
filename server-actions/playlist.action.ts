// server-actions/playlist.action.ts
"use server";

import { sql } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { unstable_cache } from "next/cache";

export interface Playlist {
    id: string;
    title: string;
    description: string;
    userId: string;
    videos: string[];
    createdAt: string;
    updatedAt: string;
}

export async function createPlaylist({
    title,
    description,
    userId,
}: {
    title: string;
    description: string;
    userId: string;
}) {
    try {
        if (!title || !userId) {
            return { success: false, error: "Title and userId are required" };
        }

        const id = crypto.randomUUID();
        const now = new Date().toISOString();

        await sql`
            INSERT INTO playlists (id, title, description, user_id, videos, created_at, updated_at)
            VALUES (${id}, ${title}, ${description || ""}, ${userId}, '{}', ${now}, ${now})
        `;

        revalidatePath("/members");

        return { success: true, id };
    } catch (error: any) {
        console.error("Error creating playlist:", error);
        return { success: false, error: error.message || "Failed to create playlist" };
    }
}

export const getPlaylistsByUserId = unstable_cache(
    async (userId: string) => {
        try {
            if (!userId) {
                return { success: false, error: "Missing userId" };
            }

            const rows = await sql`
                SELECT id, title, description, user_id AS "userId", videos, created_at AS "createdAt", updated_at AS "updatedAt"
                FROM playlists
                WHERE user_id = ${userId}
                ORDER BY created_at DESC
            `;

            const playlists = rows.map((row) => ({
                id: row.id,
                title: row.title,
                description: row.description,
                userId: row.userId,
                videos: row.videos || [],
                createdAt: row.createdAt,
                updatedAt: row.updatedAt,
            }));

            return { success: true, playlists };
        } catch (error: any) {
            console.error("Error fetching playlists:", error);
            return { success: false, error: error.message || "Failed to fetch playlists" };
        }
    },
    ["playlists-by-user"],
    { revalidate: 604800 },
);

export async function addVideoToPlaylist({
    playlistId,
    videoId,
}: {
    playlistId: string;
    videoId: string;
}) {
    try {
        if (!playlistId || !videoId) {
            return { success: false, error: "Playlist ID and Video ID are required" };
        }

        const result = await sql`
            SELECT videos FROM playlists WHERE id = ${playlistId}
        `;

        if (result.length === 0) {
            return { success: false, error: "Playlist not found" };
        }

        const currentVideos: string[] = result[0].videos || [];

        if (currentVideos.includes(videoId)) {
            return { success: false, message: "Video already in playlist" };
        }

        const updatedVideos = [...currentVideos, videoId];
        const now = new Date().toISOString();

        await sql`
            UPDATE playlists
            SET videos = ${updatedVideos}, updated_at = ${now}
            WHERE id = ${playlistId}
        `;

        return { success: true, message: "Video added to playlist" };
    } catch (error: any) {
        console.error("Error adding video to playlist:", error);
        return { success: false, error: error.message || "Failed to add video to playlist" };
    }
}

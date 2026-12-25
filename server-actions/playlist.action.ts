// server-actions/playlist.action.ts
// Data fetching backed by MongoDB (replaces MySQL).
"use server";

import { getDatabase } from "@/lib/mongodb";
import { PLAYLIST_COLLECTION } from "@/lib/schemas";
import { revalidatePath } from "next/cache";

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

        const db = (await getDatabase()) as any;
        await db.collection(PLAYLIST_COLLECTION).insertOne({
            _id: id,
            title,
            description: description || "",
            userId,
            videos: [],
            createdAt: now,
            updatedAt: now,
        });

        revalidatePath("/members");

        return { success: true, id };
    } catch (error: any) {
        console.error("Error creating playlist:", error);
        return { success: false, error: error.message || "Failed to create playlist" };
    }
}

export async function getPlaylistsByUserId(userId: string) {
    try {
        if (!userId) {
            return { success: false, error: "Missing userId" };
        }

        const db = (await getDatabase()) as any;
        const docs = await db
            .collection(PLAYLIST_COLLECTION)
            .find({ userId })
            .sort({ createdAt: -1 })
            .toArray();

        const playlists = docs.map((doc: any) => ({
            id: doc._id,
            title: doc.title,
            description: doc.description,
            userId: doc.userId,
            videos: doc.videos || [],
            createdAt: doc.createdAt,
            updatedAt: doc.updatedAt,
        }));

        return { success: true, playlists };
    } catch (error: any) {
        console.error("Error fetching playlists:", error);
        return { success: false, error: error.message || "Failed to fetch playlists" };
    }
}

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

        const db = (await getDatabase()) as any;
        const result = await db
            .collection(PLAYLIST_COLLECTION)
            .findOne({ _id: playlistId });

        if (!result) {
            return { success: false, error: "Playlist not found" };
        }

        const currentVideos: string[] = result.videos || [];

        if (currentVideos.includes(videoId)) {
            return { success: false, message: "Video already in playlist" };
        }

        const updatedVideos = [...currentVideos, videoId];
        const now = new Date().toISOString();

        await db
            .collection(PLAYLIST_COLLECTION)
            .updateOne(
                { _id: playlistId },
                { $set: { videos: updatedVideos, updatedAt: now } },
            );

        return { success: true, message: "Video added to playlist" };
    } catch (error: any) {
        console.error("Error adding video to playlist:", error);
        return { success: false, error: error.message || "Failed to add video to playlist" };
    }
}

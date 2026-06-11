// server-actions/playlist.action.ts
"use server";

import {adminDb} from "@/lib/firebase-admin";
import {FieldValue} from "firebase-admin/firestore";
import {revalidatePath} from "next/cache";

export interface Playlist {
    id: string;
    title: string;
    description: string;
    userId: string;
    videos: string[]; // array of video IDs
    createdAt: any;
    updatedAt: any;
}

const playlistsCollection = adminDb.collection("playlists");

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
            return {success: false, error: "Title and userId are required"};
        }

        const newPlaylist = {
            title,
            description: description || "",
            userId,
            videos: [],
            createdAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
        };

        const docRef = await playlistsCollection.add(newPlaylist);
        revalidatePath("/members");

        return {success: true, id: docRef.id};
    } catch (error: any) {
        console.error("Error creating playlist:", error);
        return {success: false, error: error.message || "Failed to create playlist"};
    }
}

export async function getPlaylistsByUserId(userId: string) {
    try {
        if (!userId) {
            return {success: false, error: "Missing userId"};
        }

        const snapshot = await playlistsCollection
            .where("userId", "==", userId)
            .orderBy("createdAt", "desc")
            .get();

        const playlists = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as Playlist[];

        return {success: true, playlists};
    } catch (error: any) {
        console.error("Error fetching playlists:", error);
        return {success: false, error: error.message || "Failed to fetch playlists"};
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
            return {success: false, error: "Playlist ID and Video ID are required"};
        }

        const playlistRef = playlistsCollection.doc(playlistId);
        const doc = await playlistRef.get();

        if (!doc.exists) {
            return {success: false, error: "Playlist not found"};
        }

        const data = doc.data() as Playlist;
        if (data.videos && data.videos.includes(videoId)) {
            return {success: false, message: "Video already in playlist"};
        }

        await playlistRef.update({
            videos: FieldValue.arrayUnion(videoId),
            updatedAt: FieldValue.serverTimestamp(),
        });

        return {success: true, message: "Video added to playlist"};
    } catch (error: any) {
        console.error("Error adding video to playlist:", error);
        return {success: false, error: error.message || "Failed to add video to playlist"};
    }
}

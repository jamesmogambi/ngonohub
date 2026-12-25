// server-actions/user.action.ts
// Data fetching backed by MongoDB (replaces MySQL).
"use server";

import { auth } from "@clerk/nextjs/server";
import { getDatabase } from "@/lib/mongodb";
import { USER_COLLECTION } from "@/lib/schemas";
import { revalidatePath } from "next/cache";
import { User, UserResponse, UserInput } from "@/types/user";
import { VideoService } from "@/lib/video-service";
import { Video } from "@/types/video";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});

async function sendWelcomeEmail(username: string, email: string): Promise<void> {
    try {
        const templatePath = path.join(process.cwd(), "email-templates", "welcome.html");
        let template = fs.readFileSync(templatePath, "utf-8");
        template = template.replace(/{{username}}/g, username);

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Welcome to NgonoHub!",
            html: template,
        };

        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error("Error sending welcome email:", error);
    }
}

function serializeUser(doc: any): User {
    return {
        id: doc._id,
        uid: doc.uid,
        username: doc.username,
        email: doc.email ?? null,
        dateOfBirth: doc.dateOfBirth ?? null,
        gender: doc.gender ?? null,
        country: doc.country ?? null,
        city: doc.city ?? null,
        relationship: doc.relationship ?? null,
        sexualOrientation: doc.sexualOrientation ?? null,
        website: doc.website ?? null,
        education: doc.education ?? null,
        about: doc.about ?? null,
        watchLater: doc.watchLater || [],
        watchHistory: doc.watchHistory || [],
        favorites: doc.favorites || [],
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
    };
}

export async function getUserInfo(): Promise<User | null> {
    try {
        const { userId } = await auth();
        if (!userId) return null;

        const db = (await getDatabase()) as any;
        const doc = await db.collection(USER_COLLECTION).findOne({ uid: userId });

        if (!doc) return null;

        return serializeUser(doc);
    } catch (error) {
        console.error("Error fetching user info from MongoDB:", error);
        return null;
    }
}

export async function saveUserInfo(data: Partial<UserInput>): Promise<User | null> {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const db = (await getDatabase()) as any;
        const doc = await db.collection(USER_COLLECTION).findOne({ uid: userId });

        const { dateOfBirth, ...otherData } = data;
        const now = new Date().toISOString();

        const updateData: Record<string, any> = {
            ...otherData,
            updatedAt: now,
        };

        if (typeof dateOfBirth === "string" && dateOfBirth) {
            const date = new Date(dateOfBirth);
            if (!isNaN(date.getTime())) {
                updateData.dateOfBirth = date.toISOString();
            }
        }

        if (!doc) {
            const id = crypto.randomUUID();
            const dob = typeof dateOfBirth === "string" && dateOfBirth ? new Date(dateOfBirth).toISOString() : null;

            const newDoc = {
                _id: id,
                uid: userId,
                username: data.username || "",
                dateOfBirth: dob,
                gender: data.gender ?? null,
                country: data.country ?? null,
                city: data.city ?? null,
                relationship: data.relationship ?? null,
                sexualOrientation: data.sexualOrientation ?? null,
                website: data.website ?? null,
                education: data.education ?? null,
                about: data.about ?? null,
                watchLater: [],
                watchHistory: [],
                favorites: [],
                createdAt: now,
                updatedAt: now,
            };

            await db.collection(USER_COLLECTION).insertOne(newDoc);

            revalidatePath("/members");
            return serializeUser(newDoc);
        } else {
            await db
                .collection(USER_COLLECTION)
                .updateOne({ uid: userId }, { $set: updateData });
            const updated = await db
                .collection(USER_COLLECTION)
                .findOne({ uid: userId });
            revalidatePath("/members");
            return serializeUser(updated);
        }
    } catch (error) {
        console.error("Error saving user info in MongoDB:", error);
        throw error;
    }
}

export async function createUser(userInput: UserInput): Promise<UserResponse> {
    try {
        const { uid, username, email } = userInput;

        if (!uid) {
            return { success: false, error: "Missing required field: uid" };
        }

        const db = (await getDatabase()) as any;
        const existing = await db.collection(USER_COLLECTION).findOne({ uid });

        if (existing) {
            return {
                success: true,
                data: serializeUser(existing),
                message: "User already exists",
                created: false,
            };
        }

        const id = crypto.randomUUID();
        const now = new Date().toISOString();
        const dob =
            typeof userInput.dateOfBirth === "string"
                ? new Date(userInput.dateOfBirth).toISOString()
                : null;

        const newDoc = {
            _id: id,
            uid,
            username: username || uid,
            email: email ?? null,
            dateOfBirth: dob,
            gender: userInput.gender ?? null,
            country: userInput.country ?? null,
            city: userInput.city ?? null,
            relationship: userInput.relationship ?? null,
            sexualOrientation: userInput.sexualOrientation ?? null,
            website: userInput.website ?? null,
            education: userInput.education ?? null,
            about: userInput.about ?? null,
            watchLater: [],
            watchHistory: [],
            favorites: [],
            createdAt: now,
            updatedAt: now,
        };

        await db.collection(USER_COLLECTION).insertOne(newDoc);

        revalidatePath("/members");
        await sendWelcomeEmail(username || uid, userInput.email || "");

        return {
            success: true,
            data: serializeUser(newDoc),
            message: "User created successfully in MongoDB",
            created: true,
        };
    } catch (error) {
        console.error("Error creating user in MongoDB:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function addWatchLater({ userId, videoId }: { userId: string; videoId: string }): Promise<UserResponse> {
    try {
        if (!userId || !videoId) {
            return { success: false, error: "Missing required fields: userId or videoId" };
        }

        const db = (await getDatabase()) as any;
        const doc = await db.collection(USER_COLLECTION).findOne({ uid: userId });

        if (!doc) {
            return { success: false, error: "User not found" };
        }

        const watchLater: string[] = doc.watchLater || [];

        if (watchLater.includes(videoId)) {
            return { success: true, message: "is already in Watch Later" };
        }

        const updated = [...watchLater, videoId];
        await db
            .collection(USER_COLLECTION)
            .updateOne({ uid: userId }, { $set: { watchLater: updated, updatedAt: new Date().toISOString() } });

        return { success: true, message: "added to Watch Later" };
    } catch (error) {
        console.error("Error adding video to Watch Later:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function getWatchLaterVideos({ uid }: { uid: string }): Promise<UserResponse> {
    try {
        if (!uid) {
            return { success: false, error: "User ID is required" };
        }

        const db = (await getDatabase()) as any;
        const doc = await db.collection(USER_COLLECTION).findOne({ uid });

        if (!doc) {
            return { success: false, error: "User not found" };
        }

        const videoIds: string[] = doc.watchLater || [];

        if (videoIds.length === 0) {
            return { success: true, data: [] };
        }

        const videoPromises = videoIds.map((id: string) => VideoService.getVideoById(id));
        const videos = await Promise.all(videoPromises);
        const validVideos = videos.filter((v): v is Video => v !== null);
        validVideos.reverse();

        return { success: true, data: validVideos };
    } catch (error) {
        console.error("Error fetching watch later videos:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function addToWatchHistory({ userId, videoId }: { userId: string; videoId: string }): Promise<UserResponse> {
    try {
        if (!userId || !videoId) {
            return { success: false, error: "Missing required fields: userId or videoId" };
        }

        const db = (await getDatabase()) as any;
        const doc = await db.collection(USER_COLLECTION).findOne({ uid: userId });

        if (!doc) {
            return { success: false, error: "User not found" };
        }

        let watchHistory: string[] = doc.watchHistory || [];
        watchHistory = watchHistory.filter((id: string) => id !== videoId);
        watchHistory.unshift(videoId);

        if (watchHistory.length > 50) {
            watchHistory = watchHistory.slice(0, 50);
        }

        await db
            .collection(USER_COLLECTION)
            .updateOne(
                { uid: userId },
                { $set: { watchHistory, updatedAt: new Date().toISOString() } },
            );

        return { success: true, message: "added to Watch History" };
    } catch (error) {
        console.error("Error adding video to Watch History:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function getWatchHistoryVideos({ uid }: { uid: string }): Promise<UserResponse> {
    try {
        if (!uid) {
            return { success: false, error: "User ID is required" };
        }

        const db = (await getDatabase()) as any;
        const doc = await db.collection(USER_COLLECTION).findOne({ uid });

        if (!doc) {
            return { success: false, error: "User not found" };
        }

        const videoIds: string[] = doc.watchHistory || [];

        if (videoIds.length === 0) {
            return { success: true, data: [] };
        }

        const videoPromises = videoIds.map((id: string) => VideoService.getVideoById(id));
        const videos = await Promise.all(videoPromises);
        const validVideos = videos.filter((v): v is Video => v !== null);

        return { success: true, data: validVideos };
    } catch (error) {
        console.error("Error fetching watch history videos:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function addToFavorites({ userId, videoId }: { userId: string; videoId: string }): Promise<UserResponse> {
    try {
        if (!userId || !videoId) {
            return { success: false, error: "Missing required fields: userId or videoId" };
        }

        const db = (await getDatabase()) as any;
        const doc = await db.collection(USER_COLLECTION).findOne({ uid: userId });

        if (!doc) {
            return { success: false, error: "User not found" };
        }

        const favorites: string[] = doc.favorites || [];

        if (favorites.includes(videoId)) {
            return { success: true, message: "is already in Favorites" };
        }

        const updated = [...favorites, videoId];
        await db
            .collection(USER_COLLECTION)
            .updateOne(
                { uid: userId },
                { $set: { favorites: updated, updatedAt: new Date().toISOString() } },
            );

        return { success: true, message: "added to Favorites" };
    } catch (error) {
        console.error("Error adding video to Favorites:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function getFavoriteVideos({ uid }: { uid: string }): Promise<UserResponse> {
    try {
        if (!uid) {
            return { success: false, error: "User ID is required" };
        }

        const db = (await getDatabase()) as any;
        const doc = await db.collection(USER_COLLECTION).findOne({ uid });

        if (!doc) {
            return { success: false, error: "User not found" };
        }

        const videoIds: string[] = doc.favorites || [];

        if (videoIds.length === 0) {
            return { success: true, data: [] };
        }

        const videoPromises = videoIds.map((id: string) => VideoService.getVideoById(id));
        const videos = await Promise.all(videoPromises);
        const validVideos = videos.filter((v): v is Video => v !== null);
        validVideos.reverse();

        return { success: true, data: validVideos };
    } catch (error) {
        console.error("Error fetching favorite videos:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

export async function handleLikeOrDislike({
    videoId,
    userId,
    action,
}: {
    videoId: string;
    userId: string;
    action: "like" | "dislike";
}): Promise<UserResponse> {
    try {
        if (!videoId || !userId || !action) {
            return { success: false, error: "Missing required fields" };
        }

        const result = await VideoService.handleLikeOrDislike(videoId, userId, action);

        if (!result.success) {
            return { success: false, error: result.message };
        }

        return {
            success: true,
            message: result.message,
            data: { likes: result.likes, dislikes: result.dislikes } as any,
        };
    } catch (error) {
        console.error(`Error ${action}ing video:`, error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

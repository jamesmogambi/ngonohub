// server-actions/user.action.ts
"use server";

import { auth } from "@clerk/nextjs/server";
import { sql } from "@/lib/db";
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
            subject: "Welcome to Kenya Desires XXX!",
            html: template,
        };

        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error("Error sending welcome email:", error);
    }
}

function serializeUser(row: any): User {
    return {
        id: row.id,
        uid: row.uid,
        username: row.username,
        dateOfBirth: row.date_of_birth ?? null,
        gender: row.gender ?? null,
        country: row.country ?? null,
        city: row.city ?? null,
        relationship: row.relationship ?? null,
        sexualOrientation: row.sexual_orientation ?? null,
        website: row.website ?? null,
        education: row.education ?? null,
        about: row.about ?? null,
        watchLater: row.watch_later || [],
        watchHistory: row.watch_history || [],
        favorites: row.favorites || [],
        createdAt: row.created_at,
        updatedAt: row.updated_at,
    };
}

export async function getUserInfo(): Promise<User | null> {
    try {
        const { userId } = await auth();
        if (!userId) return null;

        const rows = await sql`
            SELECT * FROM users WHERE uid = ${userId} LIMIT 1
        `;

        if (rows.length === 0) return null;

        return serializeUser(rows[0]);
    } catch (error) {
        console.error("Error fetching user info from MySQL:", error);
        return null;
    }
}

export async function saveUserInfo(data: Partial<UserInput>): Promise<User | null> {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const rows = await sql`
            SELECT * FROM users WHERE uid = ${userId} LIMIT 1
        `;

        const { dateOfBirth, ...otherData } = data;
        const now = new Date().toISOString();

        let updateData: Record<string, any> = {
            ...otherData,
            updated_at: now,
        };

        if (typeof dateOfBirth === "string" && dateOfBirth) {
            const date = new Date(dateOfBirth);
            if (!isNaN(date.getTime())) {
                updateData.date_of_birth = date.toISOString();
            }
        }

        if (rows.length === 0) {
            const id = crypto.randomUUID();
            const dob = typeof dateOfBirth === "string" && dateOfBirth ? new Date(dateOfBirth).toISOString() : null;

            await sql`
                INSERT INTO users (id, uid, username, date_of_birth, gender, country, city, relationship, sexual_orientation, website, education, about, watch_later, watch_history, favorites, created_at, updated_at)
                VALUES (${id}, ${userId}, ${data.username || ""}, ${dob}, ${data.gender ?? null}, ${data.country ?? null}, ${data.city ?? null}, ${data.relationship ?? null}, ${data.sexualOrientation ?? null}, ${data.website ?? null}, ${data.education ?? null}, ${data.about ?? null}, '[]', '[]', '[]', ${now}, ${now})
            `;

            revalidatePath("/members");
            return serializeUser({
                id, uid: userId, username: data.username || "", date_of_birth: dob,
                gender: data.gender ?? null, country: data.country ?? null,
                city: data.city ?? null, relationship: data.relationship ?? null,
                sexual_orientation: data.sexualOrientation ?? null, website: data.website ?? null,
                education: data.education ?? null, about: data.about ?? null,
                watch_later: [], watch_history: [], favorites: [],
                created_at: now, updated_at: now,
            });
        } else {
            const setEntries = Object.entries(updateData);
            const setClauses = setEntries.map(([key], idx) => `${key} = $${idx + 1}`).join(", ");
            const setValues = setEntries.map(([, value]) => value);
            await sql.query(`UPDATE users SET ${setClauses} WHERE uid = $${setEntries.length + 1}`, [...setValues, userId]);
            const updated = await sql`SELECT * FROM users WHERE uid = ${userId} LIMIT 1`;
            revalidatePath("/members");
            return serializeUser(updated[0]);
        }
    } catch (error) {
        console.error("Error saving user info in MySQL:", error);
        throw error;
    }
}

export async function createUser(userInput: UserInput): Promise<UserResponse> {
    try {
        const { uid, username } = userInput;

        if (!uid || !username) {
            return { success: false, error: "Missing required fields: uid or username" };
        }

        const existing = await sql`SELECT id FROM users WHERE uid = ${uid} LIMIT 1`;

        if (existing.length > 0) {
            const rows = await sql`SELECT * FROM users WHERE uid = ${uid} LIMIT 1`;
            return {
                success: true,
                data: serializeUser(rows[0]),
                message: "User already exists",
            };
        }

        const id = crypto.randomUUID();
        const now = new Date().toISOString();
        const dob = typeof userInput.dateOfBirth === "string" ? new Date(userInput.dateOfBirth).toISOString() : null;

        await sql`
            INSERT INTO users (id, uid, username, date_of_birth, gender, country, city, relationship, sexual_orientation, website, education, about, watch_later, watch_history, favorites, created_at, updated_at)
            VALUES (${id}, ${uid}, ${username}, ${dob}, ${userInput.gender ?? null}, ${userInput.country ?? null}, ${userInput.city ?? null}, ${userInput.relationship ?? null}, ${userInput.sexualOrientation ?? null}, ${userInput.website ?? null}, ${userInput.education ?? null}, ${userInput.about ?? null}, '[]', '[]', '[]', ${now}, ${now})
        `;

        revalidatePath("/members");
        await sendWelcomeEmail(username, userInput.email || "");

        const newUser = await sql`SELECT * FROM users WHERE uid = ${uid} LIMIT 1`;

        return {
            success: true,
            data: serializeUser(newUser[0]),
            message: "User created successfully in MySQL",
        };
    } catch (error) {
        console.error("Error creating user in MySQL:", error);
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

        const result = await sql`SELECT watch_later FROM users WHERE uid = ${userId} LIMIT 1`;

        if (result.length === 0) {
            return { success: false, error: "User not found" };
        }

        const watchLater: string[] = result[0].watch_later || [];

        if (watchLater.includes(videoId)) {
            return { success: true, message: "is already in Watch Later" };
        }

        const updated = [...watchLater, videoId];
        await sql`UPDATE users SET watch_later = ${updated}, updated_at = NOW() WHERE uid = ${userId}`;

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

        const result = await sql`SELECT watch_later FROM users WHERE uid = ${uid} LIMIT 1`;

        if (result.length === 0) {
            return { success: false, error: "User not found" };
        }

        const videoIds: string[] = result[0].watch_later || [];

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

        const result = await sql`SELECT watch_history FROM users WHERE uid = ${userId} LIMIT 1`;

        if (result.length === 0) {
            return { success: false, error: "User not found" };
        }

        let watchHistory: string[] = result[0].watch_history || [];
        watchHistory = watchHistory.filter((id: string) => id !== videoId);
        watchHistory.unshift(videoId);

        if (watchHistory.length > 50) {
            watchHistory = watchHistory.slice(0, 50);
        }

        await sql`UPDATE users SET watch_history = ${watchHistory}, updated_at = NOW() WHERE uid = ${userId}`;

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

        const result = await sql`SELECT watch_history FROM users WHERE uid = ${uid} LIMIT 1`;

        if (result.length === 0) {
            return { success: false, error: "User not found" };
        }

        const videoIds: string[] = result[0].watch_history || [];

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

        const result = await sql`SELECT favorites FROM users WHERE uid = ${userId} LIMIT 1`;

        if (result.length === 0) {
            return { success: false, error: "User not found" };
        }

        const favorites: string[] = result[0].favorites || [];

        if (favorites.includes(videoId)) {
            return { success: true, message: "is already in Favorites" };
        }

        const updated = [...favorites, videoId];
        await sql`UPDATE users SET favorites = ${updated}, updated_at = NOW() WHERE uid = ${userId}`;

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

        const result = await sql`SELECT favorites FROM users WHERE uid = ${uid} LIMIT 1`;

        if (result.length === 0) {
            return { success: false, error: "User not found" };
        }

        const videoIds: string[] = result[0].favorites || [];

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

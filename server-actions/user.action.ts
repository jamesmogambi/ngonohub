"use server";

import {auth} from "@clerk/nextjs/server";
import {usersCollection} from "@/lib/firebase-admin";
import {FieldValue} from "firebase-admin/firestore";
import {revalidatePath} from "next/cache";
import {User, UserResponse, UserInput, UserFirestoreData} from "@/types/user";
import {VideoService} from "@/lib/video-service";
import {Video} from "@/types/video";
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

// Helper function to serialize Firestore user data for client components
function serializeUser(doc: any): User {
    const data = doc.data();
    return {
        id: doc.id,
        uid: data.uid,
        username: data.username,
        dateOfBirth: data.dateOfBirth?.toDate?.()?.toISOString() || null,
        gender: data.gender || null,
        country: data.country || null,
        city: data.city || null,
        relationship: data.relationship || null,
        sexualOrientation: data.sexualOrientation || null,
        website: data.website || null,
        education: data.education || null,
        about: data.about || null,
        watchLater: data.watchLater || [],
        watchHistory: data.watchHistory || [],
        favorites: data.favorites || [],
        createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    };
}

/**
 * Fetches user details from Firestore.
 * @returns User | null
 */
export async function getUserInfo(): Promise<User | null> {
    try {
        const {userId} = await auth();
        if (!userId) return null;

        const userQuery = await usersCollection.where("uid", "==", userId).limit(1).get();

        if (userQuery.empty) {
            return null;
        }

        return serializeUser(userQuery.docs[0]);
    } catch (error) {
        console.error("Error fetching user info from Firestore:", error);
        return null;
    }
}

/**
 * Saves or updates user details in Firestore.
 * @param data The user data to save
 * @returns User | null
 */
export async function saveUserInfo(data: Partial<UserInput>): Promise<User | null> {
    try {
        const {userId} = await auth();
        if (!userId) throw new Error("Unauthorized");

        const userQuery = await usersCollection.where("uid", "==", userId).limit(1).get();

        const {dateOfBirth, ...otherData} = data;
        const updateData: any = {
            ...otherData,
            updatedAt: FieldValue.serverTimestamp(),
        };

        // If dateOfBirth is a string (from form), convert to Date
        if (typeof dateOfBirth === "string" && dateOfBirth) {
            const date = new Date(dateOfBirth);
            if (!isNaN(date.getTime())) {
                updateData.dateOfBirth = date;
            }
        }

        if (userQuery.empty) {
            // Create new user if not exists
            const newUser: any = {
                ...updateData,
                uid: userId,
                createdAt: FieldValue.serverTimestamp(),
                watchLater: [],
                watchHistory: [],
                favorites: [],
            };
            const docRef = await usersCollection.add(newUser);
            const newDoc = await docRef.get();
            revalidatePath("/members");
            return serializeUser(newDoc);
        } else {
            // Update existing user
            const userDoc = userQuery.docs[0];
            await usersCollection.doc(userDoc.id).update(updateData);
            const updatedDoc = await usersCollection.doc(userDoc.id).get();
            revalidatePath("/members");
            return serializeUser(updatedDoc);
        }
    } catch (error) {
        console.error("Error saving user info in Firestore:", error);
        throw error;
    }
}

/**
 * Creates a new user in Firestore when they sign up successfully.
 * @param userInput The user data from sign up
 * @returns UserResponse
 */
export async function createUser(userInput: UserInput): Promise<UserResponse> {
    try {
        const {uid, username} = userInput;

        if (!uid || !username) {
            return {success: false, error: "Missing required fields: uid or username"};
        }

        // Check if user already exists
        const existingUserQuery = await usersCollection.where("uid", "==", uid).limit(1).get();

        if (!existingUserQuery.empty) {
            const existingUser = serializeUser(existingUserQuery.docs[0]);
            return {
                success: true,
                data: existingUser,
                message: "User already exists",
            };
        }

        // Prepare Firestore data
        const dob = typeof userInput.dateOfBirth === "string" ? new Date(userInput.dateOfBirth) : userInput.dateOfBirth;

        const userData: UserFirestoreData = {
            uid,
            username,
            dateOfBirth: dob || null,
            gender: userInput.gender || null,
            country: userInput.country || null,
            city: userInput.city || null,
            relationship: userInput.relationship || null,
            sexualOrientation: userInput.sexualOrientation || null,
            website: userInput.website || null,
            education: userInput.education || null,
            about: userInput.about || null,
            watchLater: [],
            watchHistory: [],
            favorites: [],
            createdAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
        };

        // Create user document
        // We can use the clerk uid as the document ID if we want,
        // but the existing logic in MongoDB used auto-generated IDs and searched by uid.
        // To match the patterns in category.action.ts, we'll let Firestore generate the ID.
        const docRef = await usersCollection.add(userData);
        const newDoc = await docRef.get();
        const newUser = serializeUser(newDoc);

        revalidatePath("/members"); // Adjust path as needed for your application

        // Send welcome email
        await sendWelcomeEmail(username, userInput.email || "");

        return {
            success: true,
            data: newUser,
            message: "User created successfully in Firestore",
        };
    } catch (error) {
        console.error("Error creating user in Firestore:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

/**
 * Adds a video to the user's watch later collection in Firestore.
 * @param userId The Clerk user ID (uid)
 * @param videoId The ID of the video to add
 * @returns UserResponse
 */
export async function addWatchLater({userId, videoId}: { userId: string; videoId: string }): Promise<UserResponse> {
    try {
        if (!userId || !videoId) {
            return {success: false, error: "Missing required fields: userId or videoId"};
        }

        // Find user by uid
        const userQuery = await usersCollection.where("uid", "==", userId).limit(1).get();

        if (userQuery.empty) {
            return {success: false, error: "User not found"};
        }

        const userDoc = userQuery.docs[0];
        const userData = userDoc.data();

        // Check if video is already in watch later
        const watchLater = userData.watchLater || [];
        if (watchLater.includes(videoId)) {
            return {
                success: true,
                message: "is already in Watch Later",
            };
        }

        // Add videoId to watchLater array
        await usersCollection.doc(userDoc.id).update({
            watchLater: FieldValue.arrayUnion(videoId),
            updatedAt: FieldValue.serverTimestamp(),
        });

        return {
            success: true,
            message: "added to Watch Later",
        };
    } catch (error) {
        console.error("Error adding video to Watch Later:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

/**
 * Fetches the videos in the user's watch later collection.
 * @param uid The Clerk user ID (uid)
 * @returns UserResponse with data as Video[]
 */
export async function getWatchLaterVideos({uid}: { uid: string }): Promise<UserResponse> {
    try {
        if (!uid) {
            return {success: false, error: "User ID is required"};
        }

        // Find user by uid
        const userQuery = await usersCollection.where("uid", "==", uid).limit(1).get();

        if (userQuery.empty) {
            return {success: false, error: "User not found"};
        }

        const userData = userQuery.docs[0].data();
        const videoIds = userData.watchLater || [];

        if (videoIds.length === 0) {
            return {success: true, data: []};
        }

        // Fetch each video.
        const videoPromises = videoIds.map((id: string) => VideoService.getVideoById(id));
        const videos = await Promise.all(videoPromises);

        // Filter out any nulls if videos were deleted
        const validVideos = videos.filter((v): v is Video => v !== null);

        // Reverse to show most recently added first
        validVideos.reverse();

        return {
            success: true,
            data: validVideos,
        };
    } catch (error) {
        console.error("Error fetching watch later videos:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

/**
 * Adds a video to the user's watch history.
 * If the video is already in history, it moves it to the beginning.
 * @param userId The Clerk user ID (uid)
 * @param videoId The ID of the video to add
 * @returns UserResponse
 */
export async function addToWatchHistory({userId, videoId}: { userId: string; videoId: string }): Promise<UserResponse> {
    try {
        if (!userId || !videoId) {
            return {success: false, error: "Missing required fields: userId or videoId"};
        }

        // Find user by uid
        const userQuery = await usersCollection.where("uid", "==", userId).limit(1).get();

        if (userQuery.empty) {
            return {success: false, error: "User not found"};
        }

        const userDoc = userQuery.docs[0];
        const userData = userDoc.data();

        let watchHistory = userData.watchHistory || [];

        // Remove videoId if it already exists to move it to the front
        watchHistory = watchHistory.filter((id: string) => id !== videoId);

        // Add to the beginning of the array
        watchHistory.unshift(videoId);

        // Limit history size (e.g., last 50 videos)
        if (watchHistory.length > 50) {
            watchHistory = watchHistory.slice(0, 50);
        }

        await usersCollection.doc(userDoc.id).update({
            watchHistory: watchHistory,
            updatedAt: FieldValue.serverTimestamp(),
        });

        return {
            success: true,
            message: "added to Watch History",
        };
    } catch (error) {
        console.error("Error adding video to Watch History:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

/**
 * Fetches the videos in the user's watch history collection.
 * @param uid The Clerk user ID (uid)
 * @returns UserResponse with data as Video[]
 */
export async function getWatchHistoryVideos({uid}: { uid: string }): Promise<UserResponse> {
    try {
        if (!uid) {
            return {success: false, error: "User ID is required"};
        }

        // Find user by uid
        const userQuery = await usersCollection.where("uid", "==", uid).limit(1).get();

        if (userQuery.empty) {
            return {success: false, error: "User not found"};
        }

        const userData = userQuery.docs[0].data();
        const videoIds = userData.watchHistory || [];

        if (videoIds.length === 0) {
            return {success: true, data: []};
        }

        // Fetch videos in order of videoIds array
        const videoPromises = videoIds.map((id: string) => VideoService.getVideoById(id));
        const videos = await Promise.all(videoPromises);

        // Filter out any nulls if videos were deleted
        const validVideos = videos.filter((v): v is Video => v !== null);

        return {
            success: true,
            data: validVideos,
        };
    } catch (error) {
        console.error("Error fetching watch history videos:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

/**
 * Adds a video to the user's favorites collection in Firestore.
 * @param userId The Clerk user ID (uid)
 * @param videoId The ID of the video to add
 * @returns UserResponse
 */
export async function addToFavorites({userId, videoId}: { userId: string; videoId: string }): Promise<UserResponse> {
    try {
        if (!userId || !videoId) {
            return {success: false, error: "Missing required fields: userId or videoId"};
        }

        // Find user by uid
        const userQuery = await usersCollection.where("uid", "==", userId).limit(1).get();

        if (userQuery.empty) {
            return {success: false, error: "User not found"};
        }

        const userDoc = userQuery.docs[0];
        const userData = userDoc.data();

        // Check if video is already in favorites
        const favorites = userData.favorites || [];
        if (favorites.includes(videoId)) {
            return {
                success: true,
                message: "is already in Favorites",
            };
        }

        // Add videoId to favorites array
        await usersCollection.doc(userDoc.id).update({
            favorites: FieldValue.arrayUnion(videoId),
            updatedAt: FieldValue.serverTimestamp(),
        });

        return {
            success: true,
            message: "added to Favorites",
        };
    } catch (error) {
        console.error("Error adding video to Favorites:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

/**
 * Fetches the videos in the user's favorites collection.
 * @param uid The Clerk user ID (uid)
 * @returns UserResponse with data as Video[]
 */
export async function getFavoriteVideos({uid}: { uid: string }): Promise<UserResponse> {
    try {
        if (!uid) {
            return {success: false, error: "User ID is required"};
        }

        // Find user by uid
        const userQuery = await usersCollection.where("uid", "==", uid).limit(1).get();

        if (userQuery.empty) {
            return {success: false, error: "User not found"};
        }

        const userData = userQuery.docs[0].data();
        const videoIds = userData.favorites || [];

        if (videoIds.length === 0) {
            return {success: true, data: []};
        }

        // Fetch each video.
        const videoPromises = videoIds.map((id: string) => VideoService.getVideoById(id));
        const videos = await Promise.all(videoPromises);

        // Filter out any nulls if videos were deleted
        const validVideos = videos.filter((v): v is Video => v !== null);

        // Reverse to show most recently added first
        validVideos.reverse();

        return {
            success: true,
            data: validVideos,
        };
    } catch (error) {
        console.error("Error fetching favorite videos:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

/**
 * Handles liking or disliking a video.
 * @param videoId The ID of the video
 * @param userId The Clerk user ID
 * @param action "like" or "dislike"
 * @returns UserResponse
 */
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
            return {success: false, error: "Missing required fields"};
        }

        const result = await VideoService.handleLikeOrDislike(videoId, userId, action);

        if (!result.success) {
            return {success: false, error: result.message};
        }

        return {
            success: true,
            message: result.message,
            data: {likes: result.likes, dislikes: result.dislikes} as any,
        };
    } catch (error) {
        console.error(`Error ${action}ing video:`, error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
        };
    }
}

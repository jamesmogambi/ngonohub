/*
 * Migrated to Firestore. Original MongoDB logic commented out.
 */
/*
"use server";
import { connectToDB } from "@/lib/mongoose";
import User from "@/models/User"; // Import User model
import WatchLater from "@/models/WatchLater";
import { auth } from "@clerk/nextjs/server";
import mongoose from "mongoose"; // Import mongoose for ObjectId

import { revalidatePath } from "next/cache";

export async function createUser(formData: {
  uid: string | null;
  username: string | null;
  dateOfBirth?: Date | null;
  gender?: "MAN" | "FEMALE" | "SHEMALE" | null;
  country?: string | null;
  city?: string | null;
  relationship?: "SINGLE" | "MARRIED" | "OPEN" | null;
  sexualOrientation?: "HETERO" | "GAY" | "LESBIAN" | "BISEXUAL" | null;
  website?: string | null;
  education?: string | null;
  about?: string | null;
}) {
  try {
    await connectToDB(); // Ensure DB connection

    const {
      uid,
      username,
      dateOfBirth,
      gender,
      country,
      city,
      relationship,
      sexualOrientation,
      website,
      education,
      about,
    } = formData;

    if (!uid || !username) {
      throw new Error("Missing required fields: uid or username");
    }

    // Check if user already exists
    let user = await User.findOne({ uid }).lean(); // ✅ Convert to plain object
    if (user) return user;

    // Create new user with all fields conforming to the User model
    user = await User.create({
      uid,
      username,
      dateOfBirth: dateOfBirth || null,
      gender: gender || null,
      country: country || null,
      city: city || null,
      relationship: relationship || null,
      sexualOrientation: sexualOrientation || null,
      website: website || null,
      education: education || null,
      about: about || null,
    });

    return { success: "User created successfully" };
  } catch (error: any) {
    console.error("❌ Error creating user:", error);
    throw new Error("Failed to save user to database");
  }
}

// Fetch user details
export async function getUserInfo() {
  await connectToDB();
  const { userId } = await auth();
  if (!userId) return null;

  const user = await User.findOne({ uid: userId }); // ✅ Convert to plain object
  return user || null;
}

// Save user details
export async function saveUserInfo(data: any) {
  await connectToDB();
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const uid = userId;
  const updatedUser = await User.findOneAndUpdate(
    { uid },
    { ...data, userId },
    { new: true, upsert: true }
  ).lean();

  return updatedUser;
}

export async function addWatchLater({
  userId,
  videoId,
}: {
  userId: string;
  videoId: string;
}) {
  try {
    await connectToDB(); // Ensure DB connection

    // Convert videoId to ObjectId
    const videoObjectId = new mongoose.Types.ObjectId(videoId);

    //get the user
    const user = (await User.findOne({ uid: userId }).lean()) as {
      _id: string;
    };
    console.log("watch later user", user);

    if (!user) {
      throw new Error("User not found");
    }

    // Check if video is already in watch later
    const existingEntry = await WatchLater.findOne({
      userId: user._id, // Keep userId as a string
      videoId: videoObjectId,
    });

    if (existingEntry) {
      throw new Error("Video already in Watch Later");
    }

    const watchLater = new WatchLater({
      userId: user._id, // Keep userId as a string
      videoId: videoObjectId,
    });
    await watchLater.save();

    return {
      video: watchLater,
      message: "Added to Watch Later",
    };
  } catch (error: any) {
    console.error(error);
    throw new Error(error.message || "❌ Failed to Add Video");
  }
}

export async function getWatchLaterVideos({
  page = 1,
  limit = 50,
  uid,
}: {
  page?: number;
  limit?: number;
  uid: string;
}) {
  try {
    await connectToDB();

    const skip = (page - 1) * limit;

    // Get the current user
    const user = await User.findOne({ uid });
    if (!user) {
      throw new Error("No user found!");
    }

    // Fetch videos from WatchLater for the specific user
    const watchLaterEntries = await WatchLater.find({ userId: user._id })
      .populate("videoId") // Populate video details
      .skip(skip)
      .limit(limit)
      .lean(); // Convert to plain objects

    // Extract video details and ensure all fields are plain objects
    const videos = watchLaterEntries.map((entry) => {
      const video = entry.videoId;
      return {
        ...video,
        _id: video._id.toString(), // Convert ObjectId to string
        createdAt: video.createdAt?.toISOString(), // Convert Date to string
        updatedAt: video.updatedAt?.toISOString(), // Convert Date to string
      };
    });

    const totalVideos = await WatchLater.countDocuments({ userId: user._id });
    const totalPages = Math.ceil(totalVideos / limit);

    return { videos, totalPages, currentPage: page };
  } catch (error) {
    console.error("Error fetching watch later videos:", error);
    return { videos: [], totalPages: 1 };
  }
}

export async function getUser(uid: string) {
  try {
    const user = await User.findOne({ uid }); // ✅ Convert to plain object

    if (!user) {
      throw new Error("User not found!");
    }

    return user;
  } catch (error) {
    console.error(error || "Error fetching user");
  }
}

*/

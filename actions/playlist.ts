"use server";

import { connectToDB } from "@/lib/mongoose";
import { convertToObjectID } from "@/lib/utils";
import Playlist from "@/models/Playlist";
import mongoose from "mongoose";
import { getUserInfo } from "./user";
import User from "@/models/User";
import { parseMongoDocument } from "@/lib/parsemMongoDoc";
import { auth } from "@clerk/nextjs/server";

export async function createPlaylist({
  title,
  description,
  userId,
  visibility = "Public",
  videoIds = [],
}: any) {
  await connectToDB();

  if (!title || !userId || !description) {
    throw new Error("Title and userId are required");
  }

  console.log("userId playlist", userId);
  try {
    // const newPlaylist = await Playlist.create({
    //   title,
    //   description,
    //   user: userId,
    //   visibility,
    //   videos: videoIds,
    // });

    // get userId and convert to ObjectId
    // const user = await getUserInfo();

    const user = await User.findOne({ uid: userId }); // ✅ Convert to plain object

    console.log("user", user);

    if (user) {
      const parsedUserId = convertToObjectID(user._id);

      // 🔍 Check for existing playlist with same title for this user
      const existing = await Playlist.findOne({
        user: parsedUserId,
        title: { $regex: new RegExp(`^${title.trim()}$`, "i") }, // case-insensitive exact match
      });

      if (existing) {
        throw new Error("A playlist with this title already exists.");
      } else {
        const newPlaylist = new Playlist({
          title,
          description,
          user: parsedUserId, // ✅ Proper ObjectId conversion
          visibility,
          videos: videoIds,
        });

        await newPlaylist.save();

        console.log("new-palylist", newPlaylist);

        return {
          success: true,
        };
      }
    }
  } catch (error: any) {
    console.error("Error creating playlist:", error);
    throw new Error(error.message || "Server error while creating playlist");
  }
}

export async function getPlaylistsByUserId(userId: string) {
  await connectToDB();

  if (!userId) {
    return {
      success: false,
      message: "Missing userId",
    };
  }

  try {
    // 🔍 Step 1: Find user by UID
    const user = await User.findOne({ uid: userId });

    if (!user || !user._id) {
      return {
        success: false,
        message: "User not found",
      };
    }

    const userObjectId = convertToObjectID(user._id);

    // 🎥 Step 2: Fetch playlists created by the user
    const playlists = await Playlist.find({
      user: userObjectId,
      // visibility: "Public",
    })
      .populate("user", "username uid") // Populate user field with name and image
      .sort({ createdAt: -1 })
      .lean(); // returns plain JS objects

    const safeData = JSON.parse(JSON.stringify(playlists));

    return {
      success: true,
      playlists: safeData,
    };
  } catch (error) {
    console.error("Error fetching playlists:", error);
    return {
      success: false,
      message: "Server error while fetching playlists",
    };
  }
}

// export async function getMyPlaylists(userId: string) {
//   await connectToDB();

//   if (!userId) {
//     return {
//       success: false,
//       message: "Missing userId",
//     };
//   }

//   try {
//     // 🔍 Step 1: Find user by UID
//     const user = await User.findOne({ uid: userId });

//     if (!user || !user._id) {
//       return {
//         success: false,
//         message: "User not found",
//       };
//     }

//     const userObjectId = convertToObjectID(user._id);

//     // 🎥 Step 2: Fetch playlists created by the user
//     const playlists = await Playlist.find({
//       user: userObjectId,
//     })
//       // .populate("user", "username uid") // Populate user field with name and image
//       .sort({ createdAt: -1 })
//       .lean(); // returns plain JS objects

//     const safeData = JSON.parse(JSON.stringify(playlists));

//     return {
//       success: true,
//       playlists: safeData,
//     };
//   } catch (error) {
//     console.error("Error fetching playlists:", error);
//     return {
//       success: false,
//       message: "Server error while fetching playlists",
//     };
//   }
// }
export async function getMyPlaylists(userId: string) {
  await connectToDB();

  console.log("--user-id from client", userId);

  // 🔍 Step 1: Find user by UID
  const user = await User.findOne({ uid: userId });

  if (!user || !user._id) {
    return {
      success: false,
      message: "User not found",
    };
  }

  const userObjectId = convertToObjectID(user._id);

  // 🎥 Step 2: Fetch playlists created by the user
  const playlists = await Playlist.find({
    user: userObjectId,
    // visibility: "Public",
  })
    .populate("user", "username uid") // Populate user field with name and image
    .sort({ createdAt: -1 })
    .lean(); // returns plain JS objects
  const safeData = JSON.parse(JSON.stringify(playlists));
  console.log("object id playlists", safeData);

  return safeData;
}

export async function getPlaylistsById(playlistId: string) {
  await connectToDB();

  if (!playlistId) {
    throw new Error("Playlist ID is required");
  }

  try {
    const ObjectId = convertToObjectID(playlistId);

    // 🎥 Step 1: Fetch playlist created by the user
    const playlist = await Playlist.findById(ObjectId)

      // .populate("user", "username uid") // Populate user field with name and image
      .lean(); // returns plain JS objects

    // const safeData = JSON.parse(JSON.stringify(playlist));

    return {
      success: true,
      playlist: parseMongoDocument(playlist), // Use the utility to parse the document
    };
  } catch (error) {
    console.error("Error fetching playlist:", error);
    return {
      success: false,
      message: "Server error while fetching playlist",
    };
  }
}

export async function getPlaylistVideos(playlistId: string) {
  try {
    const playlist = await Playlist.findById(playlistId)
      .populate("videos") // populates with full Video documents
      .lean();

    console.log("fecthed playlist videos", playlist);

    if (!playlist) {
      throw new Error("Playlist not found");
    }

    // playlist.videos.forEach((video: any) => (video._id = video._id.toString()));

    return playlist; // array of populated Video objects
  } catch (error) {
    console.error("Error fetching playlist videos:", error);
    throw error;
  }
}

// actions/addVideoToPlaylist.ts

export async function addVideoToPlaylist({
  playlistId,
  videoId,
}: {
  playlistId: string;
  videoId: string;
}) {
  if (
    !mongoose.Types.ObjectId.isValid(playlistId) ||
    !mongoose.Types.ObjectId.isValid(videoId)
  ) {
    throw new Error("Invalid playlist or video ID");
  }

  const playlist = await Playlist.findById(playlistId);
  if (!playlist) {
    throw new Error("Playlist not found");
  }

  const alreadyExists = playlist.videos.some(
    (vid: mongoose.Types.ObjectId) => vid.toString() === videoId
  );

  if (alreadyExists) {
    return {
      success: false,
      message: `Video already in playlist ${playlist.title}`,
    };
  }

  playlist.videos.push(new mongoose.Types.ObjectId(videoId));
  await playlist.save();

  return {
    success: true,
    message: `Video added to playlist ${playlist.title}`,
  };
}

// GET Videos
// create a function that filters by filterBy parameter and also does pagination
"use server";
import { connectToDB, safeClone, serializeMongoDocs } from "@/lib/mongoose";
import Video from "@/models/Video";
import { toast } from "sonner";
import ErrorToast from "../components/Toasts/ErrorToast";
import { convertToHyphenated, convertToObjectID } from "@/lib/utils";
import mongoose from "mongoose";
import { getUser } from "./user";
import { parseMongoDocument } from "@/lib/parsemMongoDoc";

// GET TOTAL NUMBER OF PAGES

const ITEMS_PER_PAGE = 50;

interface FetchVideosProps {
  sortBy?: any | string; // 'latest-updates', 'duration', 'comments', 'most-popular', 'top-rated'
  page?: number;
  limit?: number;
  duration?: string;
}

export async function getVideos({
  sortBy = "latest-updates",
  page = 1,
  limit = 50,
  duration,
}: FetchVideosProps) {
  try {
    await connectToDB();

    const skip = (page - 1) * limit;

    // Sorting logic based on sortBy parameter
    let sortQuery: Record<string, 1 | -1> = { createdAt: -1 }; // Default: Latest first

    switch (sortBy) {
      case "latest-updates":
        sortQuery = { createdAt: -1 }; // Newest first
        break;
      case "duration":
        sortQuery = { duration: 1 }; // Shortest first
        break;
      case "comments":
        sortQuery = { comments: -1 }; // Most comments first
        break;
      case "most-popular":
        sortQuery = { views: -1 }; // Most views first
        break;
      case "top-rated":
        sortQuery = { rating: -1 }; // Highest rating first
        break;
      default:
        break;
    }

    // Filtering by duration
    let durationFilter: Record<string, any> = {};
    if (duration === "less-10") {
      durationFilter.duration = { $lte: "10:00" };
    } else if (duration === "10-40") {
      durationFilter.duration = { $gte: "10:00", $lte: "40:00" };
    } else if (duration === "more-40") {
      durationFilter.duration = { $gte: "40:00" };
    }

    // Fetching videos from MongoDB
    const videos = (await Video.find(durationFilter)
      .sort(sortQuery)
      .skip(skip)
      .limit(limit)
      .lean()) as { _id: any }[];

    const safeData = serializeMongoDocs(videos);
    // videos.forEach((video) => (video._id = video._id.toString()));
    // Get total count for pagination
    const totalVideos = await Video.countDocuments(durationFilter);
    const totalPages = Math.ceil(totalVideos / limit);

    return { videos: safeData, totalPages, currentPage: page };
  } catch (error) {
    console.error("Error fetching videos:", error);
    return { videos: [], totalPages: 1 };
  }
}

export async function searchVideosByTag({
  sortBy = "latest-updates",
  page = 1,
  limit = 50,
  duration,
  tag,
}: {
  sortBy?: string;
  page?: number;
  limit?: number;
  duration?: string;
  tag: string;
}) {
  try {
    await connectToDB();

    if (!tag) {
      throw new Error("Tag parameter is required");
    }

    const skip = (page - 1) * limit;

    // Sorting logic based on sortBy parameter
    let sortQuery: Record<string, 1 | -1> = { createdAt: -1 }; // Default: Latest first

    switch (sortBy) {
      case "latest-updates":
        sortQuery = { createdAt: -1 }; // Newest first
        break;
      // case "duration":
      //   sortQuery = { duration: 1 }; // Shortest first
      //   break;
      case "comments":
        sortQuery = { comments: -1 }; // Most comments first
        break;
      case "most-popular":
        sortQuery = { views: -1 }; // Most views first
        break;
      case "top-rated":
        sortQuery = { rating: -1 }; // Highest rating first
        break;
      default:
        break;
    }

    // Filtering by duration
    let durationFilter: Record<string, any> = {};
    if (duration === "less-10") {
      durationFilter.duration = { $lte: "10:00" };
    } else if (duration === "10-40") {
      durationFilter.duration = { $gte: "10:00", $lte: "40:00" };
    } else if (duration === "more-40") {
      durationFilter.duration = { $gte: "40:00" };
    }

    // Query to find videos with the specified tag and apply filters
    const videos = await Video.find({
      tags: { $in: [tag] },
      ...durationFilter,
    })
      .sort(sortQuery)
      .skip(skip)
      .limit(limit)
      .lean<{ _id: any; comments: { userId?: any }[] }[]>();

    // Convert _id to string to prevent serialization errors
    const formattedVideos = videos.map((video) => ({
      ...video,
      _id: video._id.toString(),
      comments: video.comments.map((comment) => ({
        ...comment,
        userId: comment.userId?.toString(),
      })),
    }));

    // Get total count for pagination
    const totalVideos = await Video.countDocuments({
      tags: { $in: [tag] },
      ...durationFilter,
    });
    const totalPages = Math.ceil(totalVideos / limit);

    return { videos: formattedVideos, totalPages, currentPage: page };
  } catch (error) {
    console.error("Error fetching videos:", error);
    return { videos: [], totalPages: 1 };
  }
}

export async function getVideosByTags({
  tags,
  page = 1,
  limit = 50,
  sortBy = "latest-updates",
}: {
  tags: string[];
  page?: number;
  limit?: number;
  sortBy?: string;
}) {
  try {
    await connectToDB();

    if (!tags || tags.length === 0) {
      throw new Error("Tags array is required and cannot be empty");
    }

    const skip = (page - 1) * limit;

    // Sorting logic based on sortBy parameter
    let sortQuery: Record<string, 1 | -1> = { createdAt: -1 }; // Default: Latest first

    switch (sortBy) {
      case "latest-updates":
        sortQuery = { createdAt: -1 }; // Newest first
        break;
      case "duration":
        sortQuery = { duration: 1 }; // Shortest first
        break;
      case "comments":
        sortQuery = { comments: -1 }; // Most comments first
        break;
      case "most-popular":
        sortQuery = { views: -1 }; // Most views first
        break;
      case "top-rated":
        sortQuery = { rating: -1 }; // Highest rating first
        break;
      default:
        break;
    }

    // Query to find videos that contain any of the tags
    const videos = await Video.find({
      tags: { $in: tags },
    })
      .sort(sortQuery)
      .skip(skip)
      .limit(limit)
      .lean<{ _id: any }[]>();

    // Convert _id to string for serialization
    const formattedVideos = videos.map((video) => ({
      ...video,
      _id: video._id.toString(),
    }));

    // Get total count for pagination
    const totalVideos = await Video.countDocuments({
      tags: { $in: tags },
    });
    const totalPages = Math.ceil(totalVideos / limit);

    return { videos: formattedVideos, totalPages, currentPage: page };
  } catch (error) {
    console.error("Error fetching videos by tags:", error);
    return { videos: [], totalPages: 1 };
  }
}

// export async function getVideoById(videoId: string) {
//   try {
//     await connectToDB();

//     const ID = convertToObjectID(videoId);

//     // Fetch video by ID
//     const video = await Video.findById(ID).lean<{ _id: any }>();

//     if (!video) {
//       // toast.custom(() => <ErrorToas/>)
//       throw new Error("Video not found");
//     }

//     // Convert _id to string for serialization
//     if (video && typeof video === "object" && "_id" in video) {
//       video._id = (video._id as any).toString();
//     }

//     return video;
//   } catch (error) {
//     console.error("Error fetching video by ID:", error);
//     throw new Error("Failed to fetch video");
//   }
// }

/**
 * Server action to fetch a video by its videoId.
 * @param videoId - The unique videoId string.
 * @returns The video document or null if not found.
 */
export async function getVideoById(videoId: string) {
  await connectToDB();

  try {
    const video = await Video.findOne({ videoId }).lean();

    const safeData = safeClone(video);
    // const res = parseMongoDocument(video);
    return safeData;
  } catch (error) {
    console.error(`Error fetching video with ID ${videoId}:`, error);
    return null;
  }
}

export async function handleLikeOrDislike({
  videoId,
  uid,
  action, // 'like' or 'dislike'
}: {
  videoId: string;
  uid: string;
  action: "like" | "dislike";
}) {
  try {
    await connectToDB();

    // Validate inputs
    if (!videoId || !uid || !action) {
      throw new Error("All fields (videoId, userId, action) are required");
    }

    // Convert videoId to ObjectId
    const videoObjectId = new mongoose.Types.ObjectId(videoId);

    // Get user
    const user = await getUser(uid);
    if (!user) {
      throw new Error("User not found");
    }

    const userId = user._id.toString();
    // Find the video in the database
    const video = await Video.findById(videoObjectId);
    if (!video) {
      throw new Error("Video not found");
    }

    // Determine whether to add or remove the like/dislike
    let updatedVideo;
    if (action === "like") {
      if (video.userLikes.includes(userId)) {
        // If the user has already liked, remove the like
        updatedVideo = await Video.findByIdAndUpdate(
          videoObjectId,
          { $pull: { userLikes: userId }, $inc: { likes: -1 } },
          { new: true },
        );
      } else {
        // If the user hasn't liked, add the like and remove dislike if it exists
        updatedVideo = await Video.findByIdAndUpdate(
          videoObjectId,
          {
            $push: { userLikes: userId },
            $pull: { userDislikes: userId },
            $inc: {
              likes: 1,
              dislikes: video.userDislikes.includes(userId) ? -1 : 0,
            },
          },
          { new: true },
        );
      }
    } else if (action === "dislike") {
      if (video.userDislikes.includes(userId)) {
        // If the user has already disliked, remove the dislike
        updatedVideo = await Video.findByIdAndUpdate(
          videoObjectId,
          { $pull: { userDislikes: userId }, $inc: { dislikes: -1 } },
          { new: true },
        );
      } else {
        // If the user hasn't disliked, add the dislike and remove like if it exists
        updatedVideo = await Video.findByIdAndUpdate(
          videoObjectId,
          {
            $push: { userDislikes: userId },
            $pull: { userLikes: userId },
            $inc: {
              dislikes: 1,
              likes: video.userLikes.includes(userId) ? -1 : 0,
            },
          },
          { new: true },
        );
      }
    }

    return {
      success: true,
      message: `Video ${action}d successfully!`,
      updatedVideo,
    };
  } catch (error: any) {
    console.error("Error handling like/dislike:", error);
    throw new Error(error.message || "Failed to handle like/dislike.");
  }
}

export async function getVideosByCategory({
  sortBy = "latest-updates",
  page = 1,
  limit = 50,
  duration,
  category,
}: FetchVideosProps & { category?: string }) {
  try {
    await connectToDB();

    const skip = (page - 1) * limit;

    // Sorting logic
    let sortQuery: Record<string, 1 | -1> = { createdAt: -1 };
    switch (sortBy) {
      case "duration":
        sortQuery = { duration: 1 };
        break;
      case "comments":
        sortQuery = { comments: -1 };
        break;
      case "most-popular":
        sortQuery = { views: -1 };
        break;
      case "top-rated":
        sortQuery = { rating: -1 };
        break;
      default:
        sortQuery = { createdAt: -1 };
    }

    // Duration filter
    const durationFilter: Record<string, any> = {};
    if (duration === "less-10") {
      durationFilter.duration = { $lte: "10:00" };
    } else if (duration === "10-40") {
      durationFilter.duration = { $gte: "10:00", $lte: "40:00" };
    } else if (duration === "more-40") {
      durationFilter.duration = { $gte: "40:00" };
    }

    // Category filter
    const categoryFilter: Record<string, any> = {};
    if (category) {
      categoryFilter.categories = { $in: [category] };
    }

    // Combined filters
    const filters = { ...durationFilter, ...categoryFilter };

    // Query videos
    const videos = await Video.find(filters)
      .sort(sortQuery)
      .skip(skip)
      .limit(limit)
      .lean();

    // videos.forEach((video: any) => (video._id = video._id.toString()));
    // const formattedVideos = videos.map((video: any) => ({
    //   ...video,
    //   _id: video._id.toString(),
    // }));

    const safeData = JSON.parse(JSON.stringify(videos));

    const totalVideos = await Video.countDocuments(filters);
    const totalPages = Math.ceil(totalVideos / limit);

    return { videos: safeData, totalPages, currentPage: page };
  } catch (error) {
    console.error("Error fetching videos:", error);
    return { videos: [], totalPages: 1 };
  }
}

/**
 * Fetches related videos based on shared  categories.
 * Excludes the current video from results.
 */
export async function getRelatedVideos(videoId: string, limit = 12) {
  const currentVideo: any = await Video.findOne({ videoId }).lean();
  if (!currentVideo) return [];

  const { categories = [], pornstars = [] } = currentVideo;

  const videos = await Video.find({
    videoId: { $ne: videoId }, // exclude current video
    $or: [
      { categories: { $in: categories } },
      { pornstars: { $in: pornstars } },
    ],
  })
    .sort({ createdAt: -1 }) // newest first
    .limit(limit)
    .lean();
  videos.forEach((video: any) => (video._id = video._id.toString()));

  return videos;
}

export async function getVideosByIds(videoIds: string[]) {
  await connectToDB();

  if (!Array.isArray(videoIds) || videoIds.length === 0) {
    throw new Error("No video IDs provided");
  }

  const validIds = videoIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
  if (validIds.length === 0) {
    throw new Error("No valid video IDs");
  }

  const res = await Video.find({ _id: { $in: validIds } }).lean();
  const videos = serializeMongoDocs(res);
  console.log("get videos by ids////----", videos);

  return videos;

  // return videos.map((video: any) => ({
  //   _id: video._id.toString(),
  //   videoId: video.videoId,
  //   title: video.title,
  //   duration: video.duration,
  //   views: video.views,
  //   likes: video.likes,
  //   dislikes: video.dislikes,
  //   videoQuality: video.videoQuality,
  //   sourceUrl: video.sourceUrl,
  //   muxStatus: video.muxStatus,
  //   muxAssetId: video.muxAssetId,
  //   muxPlaybackId: video.muxPlaybackId,
  //   muxResolution: video.muxResolution,
  //   muxAspectRatio: video.muxAspectRatio,
  //   categories: video.categories,
  //   tags: video.tags,
  //   pornstars: video.pornstars,
  //   uploader: video.uploader,
  //   userLikes: video.userLikes,
  //   userDislikes: video.userDislikes,
  //   comments: video.comments,
  //   createdAt: video.createdAt.toISOString(),
  //   updatedAt: video.updatedAt.toISOString(),
  // }));
}

// get all videos
export async function getAllVideos() {
  try {
    await connectToDB();

    const allVideos = await Video.find({}).lean();

    const safeData = serializeMongoDocs(allVideos);

    return { videos: safeData };
  } catch (error) {
    console.error("Error fetching videos:", error);
    return { videos: [] };
  }
}

// Get Newest Videos
type GetLatestVideosParams = {
  limit?: number;
};

export async function getLatestVideos({
  limit = 20,
}: GetLatestVideosParams = {}) {
  try {
    await connectToDB();

    const videos = await Video.find()
      .sort({ createdAt: -1 }) // newest first
      .limit(limit)
      .lean(); // faster & serializable

    return {
      success: true,
      data: videos,
    };
  } catch (error) {
    console.error("Failed to fetch latest videos:", error);
    return {
      success: false,
      data: [],
      error: "Failed to fetch latest videos",
    };
  }
}

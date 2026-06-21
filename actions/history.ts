/*
 * Migrated to Firestore. Original MongoDB logic commented out.
 */
/*
"use server";

import { connectToDB } from "@/lib/mongoose";
import Video from "@/models/Video";
import WatchHistory from "@/models/WatchHistory";
import { auth, currentUser } from "@clerk/nextjs/server";

interface Params {
  //   userId: string;
  videoId: string;
}

export async function saveWatchHistory({ videoId }: Params) {
  await connectToDB();

  const { userId } = await auth();

  const userObj = await currentUser();
  console.log("suth id from history", userId);

  if (!userId) {
    throw new Error("User not authenticated");
  }

  try {
    await WatchHistory.updateOne(
      { userId, videoId },
      {
        $setOnInsert: {
          watchedAt: new Date(),
          progressSeconds: 0,
          completed: false,
        },
      },
      { upsert: true }
    );

    console.log("/history saved correctly");
  } catch (error) {
    console.error("Failed to save watch history:", error);
  }
}

export async function getUserWatchHistory() {
  await connectToDB();

  const { userId } = await auth();
  if (!userId) throw new Error("User not authenticated");

  // Step 1: Get watch history
  const history = await WatchHistory.find({ userId })
    .sort({ watchedAt: -1 })
    .limit(30)
    .lean();

  // Step 2: Extract videoIds
  const videoIds = history.map((entry) => entry.videoId);

  // Step 3: Fetch video details
  const videos = await Video.find({ videoId: { $in: videoIds } }).lean();

  videos.forEach((video: any) => (video._id = video._id.toString()));

  return videos;
}

*/

/*
 * Migrated to Firestore. Original MongoDB logic commented out.
 */
/*
"use server";

import { connectToDB } from "@/lib/mongoose";
import Favorite from "@/models/Favorite";

export const addToFavorites = async (userId: string, videoId: any) => {
  try {
    await connectToDB();

    // const newFavorite = new Favorite({
    //   user: new mongoose.Types.ObjectId(userId),
    //   video: new mongoose.Types.ObjectId(videoId),
    // });

    // await newFavorite.save();

    const favorite = await Favorite.findOneAndUpdate(
      { user: userId, video: videoId },
      {},
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return { success: true, message: "Video favorited", favorite };
  } catch (error) {
    console.error("Error adding to favorites:", error);
  }
};

export const isFavorite = async (userId: string, videoId: string) => {
  try {
    await connectToDB();

    const favorite = await Favorite.findOne({ user: userId, video: videoId });

    return { success: true, isFavorite: !!favorite };
  } catch (error) {
    console.error("Error checking favorite:", error);
    return { success: false, message: "Server error" };
  }
};

export async function getFavoritesByUserId(userId: any) {
  await connectToDB();

  try {
    const favorites = await Favorite.find({ user: userId }).populate("video");
    return { success: true, favorites };
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return { success: false, message: "Server error" };
  }
}

export async function removeFavorite({ userId, videoId }: any) {
  await connectToDB();

  try {
    const result = await Favorite.findOneAndDelete({
      user: userId,
      video: videoId,
    });

    if (!result) {
      return { success: false, message: "Favorite not found" };
    }

    return { success: true, message: "Favorite removed" };
  } catch (error) {
    console.error("Error removing favorite:", error);
    return { success: false, message: "Server error" };
  }
}

*/

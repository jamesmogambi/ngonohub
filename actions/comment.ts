/*
 * Migrated to Firestore. Original MongoDB logic commented out.
 */
/*
"use server";
import { connectToDB } from "@/lib/mongoose";
import { convertToObjectID } from "@/lib/utils";
import Video from "@/models/Video";
import mongoose from "mongoose";
import { getUser } from "./user";
import Comment from "@/models/Comment";

export async function addComment({
  videoId,
  userId,
  comment,
}: {
  videoId: string;
  userId: string;
  comment: string;
}) {
  try {
    await connectToDB();

    // Validate input
    if (!videoId || !userId || !comment) {
      throw new Error("All fields (videoId, userId, comment) are required");
    }

    // Convert videoId to ObjectId
    const videoObjectId = new mongoose.Types.ObjectId(videoId);

    // Get the user
    const user = await getUser(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const parsedUserId = convertToObjectID(user._id);

    // Check if the user has already added the same comment for the video
    const existingComment = await Comment.findOne({
      userId: parsedUserId,
      videoId: videoObjectId,
      // text: comment,
    });

    if (existingComment) {
      throw new Error("You have already commented.");
    }

    // Create a new comment
    const newComment = new Comment({
      userId: parsedUserId,
      videoId: videoObjectId,
      text: comment,
      likes: [],
      dislikes: [],
      replies: [],
    });

    // Save the new comment to the database
    await newComment.save();

    // Return a plain object to avoid circular references or unsupported types
    return {
      success: true,
      message: "Comment added successfully!",
      comment: {
        _id: newComment._id.toString(),
        userId: newComment.userId.toString(),
        videoId: newComment.videoId.toString(),
        text: newComment.text,
        likes: newComment.likes,
        dislikes: newComment.dislikes,
        replies: newComment.replies,
        createdAt: newComment.createdAt?.toISOString(),
        updatedAt: newComment.updatedAt?.toISOString(),
      },
    };
  } catch (error: any) {
    console.error("Error adding comment:", error);
    throw new Error(error.message || "Failed to add comment.");
  }
}

export async function addLikeOrDislike({
  commentId,
  userId,
  action, // 'like' or 'dislike'
}: {
  commentId: string;
  userId: string;
  action: "like" | "dislike"; // Defines the action (like or dislike)
}) {
  try {
    // Connect to DB
    await connectToDB();

    // Validate inputs
    if (!commentId || !userId || !action) {
      throw new Error("All fields (commentId, userId, action) are required");
    }

    // Convert commentId to ObjectId
    const commentObjectId = new mongoose.Types.ObjectId(commentId);

    // Get the user (validate if user exists)
    const user = await getUser(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const userObjectId = user._id.toString();

    // Find the comment in the database
    const comment = await Comment.findById(commentObjectId);
    if (!comment) {
      throw new Error("Comment not found");
    }

    // Determine whether to add or remove the like/dislike
    let updatedComment;
    if (action === "like") {
      if (comment.likes.includes(userObjectId)) {
        // If the user has already liked, remove the like
        updatedComment = await Comment.findByIdAndUpdate(
          commentObjectId,
          { $pull: { likes: userObjectId } },
          { new: true }
        );
      } else {
        // If the user hasn't liked, add the like and remove dislike if it exists
        updatedComment = await Comment.findByIdAndUpdate(
          commentObjectId,
          { $push: { likes: userObjectId }, $pull: { dislikes: userObjectId } },
          { new: true }
        );
      }
    } else if (action === "dislike") {
      if (comment.dislikes.includes(userObjectId)) {
        // If the user has already disliked, remove the dislike
        updatedComment = await Comment.findByIdAndUpdate(
          commentObjectId,
          { $pull: { dislikes: userObjectId } },
          { new: true }
        );
      } else {
        // If the user hasn't disliked, add the dislike and remove like if it exists
        updatedComment = await Comment.findByIdAndUpdate(
          commentObjectId,
          { $push: { dislikes: userObjectId }, $pull: { likes: userObjectId } },
          { new: true }
        );
      }
    }

    // Ensure the updated comment is returned as a plain object
    return {
      success: true,
      message: `Comment ${action}d successfully!`,
      updatedComment: {
        ...updatedComment.toObject(),
        _id: updatedComment._id.toString(),
        createdAt: updatedComment.createdAt?.toISOString(),
        updatedAt: updatedComment.updatedAt?.toISOString(),
      },
    };
  } catch (error: any) {
    console.error("Error handling like/dislike:", error);
    throw new Error(error.message || "Failed to handle like/dislike.");
  }
}

export async function getComments({
  videoId,
  page = 1,
  limit = 20,
}: {
  videoId: string;
  page?: number;
  limit?: number;
}) {
  try {
    await connectToDB();

    // Validate input
    if (!videoId) {
      throw new Error("Video ID is required");
    }

    // Convert videoId to ObjectId
    const videoObjectId = new mongoose.Types.ObjectId(videoId);

    const skip = (page - 1) * limit;

    // Fetch comments for the video
    const comments = await Comment.find({ videoId: videoObjectId })
      .sort({ createdAt: -1 }) // Sort by newest first
      .skip(skip)
      .limit(limit)
      .lean(); // Convert to plain objects

    // Get total number of comments
    const totalComments = await Comment.countDocuments({
      videoId: videoObjectId,
    });

    // Ensure all fields are plain objects and remove unsupported types
    const formattedComments = comments.map((comment: any) => ({
      ...comment,
      _id: comment._id.toString(),
      userId: comment.userId.toString(),
      videoId: comment.videoId.toString(),
      createdAt: comment.createdAt?.toISOString(),
      updatedAt: comment.updatedAt?.toISOString(),
    }));

    return {
      comments: formattedComments,
      totalComments,
    };
  } catch (error: any) {
    console.error("Error fetching comments:", error);
    throw new Error(error.message || "Failed to fetch comments.");
  }
}

*/

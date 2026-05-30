/*
import mongoose from "mongoose";

const VideoSchema = new mongoose.Schema(
  {
    videoId: {
      type: String,
      required: true,
    },
    title: String,
    videoUrl: String,
    thumbnail: String,
    views: Number,
    duration: String,
    rating: Number,
    tags: [String],
    likes: Number,
    dislikes: Number,
    userLikes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // Track users who liked the video
    userDislikes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // Track users who disliked the video
    actors: [String],
    categories: [String],
    comments: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Reference to User model
        comment: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

const Video = mongoose.models.Video || mongoose.model("Video", VideoSchema);
export default Video;
*/

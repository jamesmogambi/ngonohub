/*
import mongoose from "mongoose";

const PlaylistSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    visibility: {
      type: String,
      enum: ["Public", "Private"],
      default: "Public",
    },
    videos: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Video",
      },
    ],

    subscribers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    views: {
      type: Number,
      default: 1,
    },

    thumbNail: [
      {
        type: String,
        default: [],
      },
    ],
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

const Playlist =
  mongoose.models.Playlist || mongoose.model("Playlist", PlaylistSchema);
export default Playlist;
*/

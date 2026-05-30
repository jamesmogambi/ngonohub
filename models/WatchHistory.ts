/*
import { Schema, model, models } from "mongoose";

const WatchHistorySchema = new Schema(
  {
    userId: {
      type: String,
      //   ref: "User",
      required: true,
      index: true,
    },
    videoId: {
      type: String,
      required: true,
      index: true,
    },
    watchedAt: {
      type: Date,
      default: Date.now,
    },
    progressSeconds: {
      type: Number,
      default: 0,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    device: {
      type: String,
      enum: ["mobile", "desktop", "tablet"],
    },
    ipAddress: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate history entries per user/video
WatchHistorySchema.index({ userId: 1, videoId: 1 }, { unique: true });

export default models.WatchHistory || model("WatchHistory", WatchHistorySchema);
*/

/*
import mongoose from "mongoose";

const WatchLaterSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  videoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Video",
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

const WatchLater =
  mongoose.models.WatchLater || mongoose.model("WatchLater", WatchLaterSchema);

export default WatchLater;
*/

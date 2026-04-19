// types/video.ts
import { Timestamp } from "firebase-admin/firestore";

export interface Video {
  id?: string;
  videoId: string;
  title: string;
  sourceUrl: string;
  thumbnail: string;
  views: number;
  duration: string;
  videoQuality: string;
  uploader: string;
  rating?: number;
  tags?: string[];
  likes: number;
  dislikes: number;
  userLikes: string[]; // Array of user IDs
  userDislikes: string[]; // Array of user IDs
  categories: string[];
  pornstars: string[];
  comments: VideoComment[];
  muxAssetId: string;
  muxPlaybackId: string;
  muxResolution: string;
  muxAspectRatio: string;
  muxStatus: "preparing" | "ready" | "errored";
  createdAt: Timestamp | string;
  updatedAt: Timestamp | string;
}

export interface VideoComment {
  userId: string;
  comment: string;
  createdAt: Date;
}

export interface VideoInput {
  videoId: string;
  title: string;
  sourceUrl: string;
  thumbnail?: string;
  views: number;
  duration: string;
  videoQuality: string;
  uploader: string;
  likes: number;
  dislikes: number;
  categories: string[];
  pornstars: string[];
  muxAssetId?: string;
  muxPlaybackId?: string;
  muxResolution?: string;
  muxAspectRatio?: string;
  muxStatus?: "preparing" | "ready" | "errored";
}

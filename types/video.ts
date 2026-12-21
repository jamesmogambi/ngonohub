// types/video.ts
export interface Video {
    id?: string;
    videoId: string;
    title: string;
    sourceUrl: string;
    thumbnail: string;
    views: number;
    likes: number;
    dislikes: number;
    duration: string;
    videoQuality: string;
    uploader: string;
    categories: string[];
    pornstars: string[];
    tags: string[];
    userLikes: string[];
    userDislikes: string[];
    comments: any[];
    createdAt: string;
    updatedAt: string;
    muxAssetId: string;
    muxPlaybackId: string;
    muxDuration: number;
    muxStatus: "preparing" | "ready" | "errored";
    muxAspectRatio: string;
    muxResolution: string;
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
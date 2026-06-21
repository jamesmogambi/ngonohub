interface SearchTag {
    _id: string; // ObjectId as string after serialization
    tag: string;
    count: number;
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
    __v?: number;
}
interface Category {
    thumbnail: string;
    name: string;
    _id: string;
    _v: number;
    createtedAt: string;
    updatedAt: string;
}

// interface Video {
//   id: string;
//   thumbnail: string;
//   duration: string;
//   video_url: string;
// }

// interface IVideo {
//   _id: string;
//   title: string;
//   __v: number;
//   actors: string[];
//   categories: string[];
//   comments: string[];
//   createdAt: string;
//   dislikes: number;
//   duration: string;
//   likes: number;
//   rating: number;
//   tags: string[];
//   thumbnail: string;
//   updatedAt: string;
//   views: number;
//   videoUrl: string;
// }

interface IVideo {
    _id: string; // MongoDB ObjectId as string
    videoId: string;
    __v: number;
    categories: string[];
    comments: string[]; // Assuming comments are stored as strings or empty for now
    createdAt: number; // Unix timestamp in milliseconds
    updatedAt: number;
    dislikes: number;
    duration: string; // e.g., "11min"
    likes: number;
    muxAspectRatio: string; // e.g., "16:9"
    muxAssetId: string;
    muxPlaybackId: string;
    muxResolution: string; // e.g., "HD"
    muxStatus: "ready" | "errored" | "preparing" | string; // Extend as needed
    pornstars: string[];
    sourceUrl: string;
    tags: string[];
    title: string;
    uploader: string;
    userDislikes: string[]; // Assuming user IDs or usernames
    userLikes: string[];
    videoQuality: string; // e.g., "1080p"
    views: number;
}

interface IComment {
    _id: string;
    userId: string;
    videoId: string;
    text: string;
    likes: any;
    dislikes: any;
    createdAt: string;
    updatedAt: string;
    _v: number;
}

interface PlaylistStats {
    playlistId: string;
    title: string;
    views: number;
    videoCount: number;
    subscriberCount: number;
    user: {
        uid: uid;
        username: string;
        _id: string;
    };
    videos: string[];
    description: string;
    visibility: string;
    createdAt: string;
    updatedAt: string;
}

interface IPlaylist {
    _id: string;
    title: string;
    description?: string;
    user: string; // ObjectId as string
    visibility: "Public" | "Private";
    videos: string[]; // Array of ObjectId references to Video
    subscribers: string[]; // Array of ObjectId references to User
    views: number;
    thumbNail: string[];
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
}

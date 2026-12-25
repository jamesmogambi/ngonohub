import { z } from "zod";

export const VIDEO_COLLECTION = "videos";

export const VideoInsertSchema = z.object({
    _id: z.string().optional(),
    videoId: z.string().min(1),
    title: z.string().min(1),
    sourceUrl: z.string().url(),
    thumbnail: z.string().optional().nullable(),
    views: z.number().int().nonnegative().default(0),
    likes: z.number().int().nonnegative().default(0),
    dislikes: z.number().int().nonnegative().default(0),
    duration: z.string().optional().nullable(),
    videoQuality: z.string().optional().nullable(),
    uploader: z.string().optional().nullable(),
    categories: z.array(z.string()).default([]),
    pornstars: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    userLikes: z.array(z.string()).default([]),
    userDislikes: z.array(z.string()).default([]),
    comments: z.array(z.string()).default([]),
    createdAt: z.string().datetime().optional(),
    updatedAt: z.string().datetime().optional(),
    // Telegram autopost fields
    approved: z.boolean().default(false),
    postedAt: z.string().datetime().optional().nullable(),
    telegramClaimedAt: z.string().datetime().optional().nullable(),
    muxAssetId: z.string().optional().nullable(),
    muxPlaybackId: z.string().optional().nullable(),
    muxDuration: z.number().optional().nullable(),
    muxStatus: z.string().optional().nullable(),
    muxAspectRatio: z.string().optional().nullable(),
    muxResolution: z.string().optional().nullable(),
});

export const VideoUpdateSchema = VideoInsertSchema.partial().omit({ _id: true });

export type Video = z.infer<typeof VideoInsertSchema> & {
    _id: string;
};
export type VideoInsert = z.infer<typeof VideoInsertSchema>;
export type VideoUpdate = z.infer<typeof VideoUpdateSchema>;

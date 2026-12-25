import { z } from "zod";

export const PLAYLIST_COLLECTION = "playlists";

export const PlaylistInsertSchema = z.object({
    _id: z.string().optional(),
    title: z.string().min(1),
    description: z.string().optional().nullable(),
    userId: z.string().min(1),
    videos: z.array(z.string()).default([]),
    createdAt: z.string().datetime().optional(),
    updatedAt: z.string().datetime().optional(),
});

export const PlaylistUpdateSchema = PlaylistInsertSchema.partial().omit({
    _id: true,
});

export type Playlist = z.infer<typeof PlaylistInsertSchema> & {
    _id: string;
};
export type PlaylistInsert = z.infer<typeof PlaylistInsertSchema>;
export type PlaylistUpdate = z.infer<typeof PlaylistUpdateSchema>;

import { z } from "zod";

export const COMMENT_COLLECTION = "comments";

export const CommentInsertSchema = z.object({
    _id: z.string().optional(),
    userId: z.string().min(1),
    videoId: z.string().min(1),
    text: z.string().min(1),
    likes: z.array(z.string()).default([]),
    dislikes: z.array(z.string()).default([]),
    createdAt: z.string().datetime().optional(),
    updatedAt: z.string().datetime().optional(),
});

export const CommentUpdateSchema = CommentInsertSchema.partial().omit({
    _id: true,
});

export type Comment = z.infer<typeof CommentInsertSchema> & {
    _id: string;
};
export type CommentInsert = z.infer<typeof CommentInsertSchema>;
export type CommentUpdate = z.infer<typeof CommentUpdateSchema>;

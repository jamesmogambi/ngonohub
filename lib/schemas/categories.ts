import { z } from "zod";

export const CATEGORY_COLLECTION = "categories";

export const CategoryInsertSchema = z.object({
    _id: z.string().optional(),
    name: z.string().min(1).max(255),
    thumbnail: z.string().optional().nullable(),
    createdAt: z.string().datetime().optional(),
    updatedAt: z.string().datetime().optional(),
});

export const CategoryUpdateSchema = CategoryInsertSchema.partial().omit({
    _id: true,
});

export type Category = z.infer<typeof CategoryInsertSchema> & {
    _id: string;
};
export type CategoryInsert = z.infer<typeof CategoryInsertSchema>;
export type CategoryUpdate = z.infer<typeof CategoryUpdateSchema>;

import { z } from "zod";

export const SEARCH_TERM_COLLECTION = "search_terms";

export const SearchTermInsertSchema = z.object({
    _id: z.string().optional(),
    term: z.string().min(1),
    normalizedTerm: z.string().min(1),
    count: z.number().int().nonnegative().default(0),
    lastSearchedAt: z.string().datetime().optional().nullable(),
    createdAt: z.string().datetime().optional(),
    updatedAt: z.string().datetime().optional(),
});

export const SearchTermUpdateSchema = SearchTermInsertSchema.partial().omit({
    _id: true,
});

export type SearchTerm = z.infer<typeof SearchTermInsertSchema> & {
    _id: string;
};
export type SearchTermInsert = z.infer<typeof SearchTermInsertSchema>;
export type SearchTermUpdate = z.infer<typeof SearchTermUpdateSchema>;

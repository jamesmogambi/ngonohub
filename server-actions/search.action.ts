// server-actions/search.action.ts
"use server";

import { SearchService, SearchTerm } from "@/lib/search-service";
import { unstable_cache } from "next/cache";

/**
 * Server action to fetch popular search terms.
 * Cached for 7 days to dramatically improve performance.
 */
export const getPopularSearchTerms = unstable_cache(
    async (limit = 10): Promise<SearchTerm[]> => {
        try {
            return await SearchService.getPopularSearchTerms(limit);
        } catch (error) {
            console.error("Error in getPopularSearchTerms server action:", error);
            return [];
        }
    },
    ["popular-search-terms"],
    { revalidate: 604800 }, // 7 days
);

// Optional: Add a function to invalidate cache when needed
import { revalidateTag } from "next/cache";

export async function revalidateSearchCaches() {
    revalidateTag("popular-search-terms");
}

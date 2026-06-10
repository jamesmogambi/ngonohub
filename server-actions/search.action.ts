// server-actions/search.action.ts
"use server";

import { SearchService, SearchTerm } from "@/lib/search-service";

/**
 * Server action to fetch popular search terms.
 */
export async function getPopularSearchTerms(limit = 10): Promise<SearchTerm[]> {
    try {
        return await SearchService.getPopularSearchTerms(limit);
    } catch (error) {
        console.error("Error in getPopularSearchTerms server action:", error);
        return [];
    }
}

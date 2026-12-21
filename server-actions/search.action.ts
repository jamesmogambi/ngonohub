// server-actions/search.action.ts
"use server";

import { SearchService, SearchTerm } from "@/lib/search-service";

export async function getPopularSearchTerms(limit = 10): Promise<SearchTerm[]> {
    try {
        return await SearchService.getPopularSearchTerms(limit);
    } catch (error) {
        console.error("Error in getPopularSearchTerms server action:", error);
        return [];
    }
}

import { revalidateTag } from "next/cache";

export async function revalidateSearchCaches() {
    revalidateTag("popular-search-terms");
}

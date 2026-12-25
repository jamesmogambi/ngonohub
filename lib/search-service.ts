// lib/search-service.ts
// Data fetching backed by MongoDB (replaces MySQL).
import { getDatabase } from "@/lib/mongodb";
import { SEARCH_TERM_COLLECTION } from "@/lib/schemas";

export interface SearchTerm {
    id: string;
    term: string;
    count: number;
    lastSearchedAt: string | null;
}

export class SearchService {
    static async trackSearchTerm(term: string): Promise<void> {
        if (!term || term.trim() === "") return;

        const normalizedTerm = term.trim().toLowerCase();
        const now = new Date().toISOString();

        try {
            const db = (await getDatabase()) as any;
            await db
                .collection(SEARCH_TERM_COLLECTION)
                .updateOne(
                    { _id: normalizedTerm },
                    {
                        $setOnInsert: {
                            _id: normalizedTerm,
                            term: normalizedTerm,
                            normalizedTerm,
                            createdAt: now,
                            updatedAt: now,
                        },
                        $set: { lastSearchedAt: now, updatedAt: now },
                        $inc: { count: 1 },
                    },
                    { upsert: true },
                );
        } catch (error) {
            console.error("Error tracking search term:", error);
        }
    }

    static async getPopularSearchTerms(limit = 10): Promise<SearchTerm[]> {
        try {
            const db = (await getDatabase()) as any;
            const rows = await db
                .collection(SEARCH_TERM_COLLECTION)
                .find({})
                .sort({ count: -1 })
                .limit(limit)
                .toArray();

            return rows.map((row: any) => ({
                id: row._id,
                term: row.term,
                count: Number(row.count),
                lastSearchedAt: row.lastSearchedAt ?? null,
            }));
        } catch (error) {
            console.error("Error fetching popular search terms:", error);
            return [];
        }
    }
}

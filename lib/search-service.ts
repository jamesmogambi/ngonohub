// lib/search-service.ts
import { sql } from "./db";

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

        try {
            await sql`
                INSERT INTO search_terms (id, term, normalized_term, count, last_searched_at)
                VALUES (${normalizedTerm}, ${normalizedTerm}, 1, NOW())
                ON CONFLICT (id) DO UPDATE SET
                    count = search_terms.count + 1,
                    last_searched_at = NOW()
            `;
        } catch (error) {
            console.error("Error tracking search term:", error);
        }
    }

    static async getPopularSearchTerms(limit = 10): Promise<SearchTerm[]> {
        try {
            const rows = await sql`
                SELECT id, term, count, last_searched_at
                FROM search_terms
                ORDER BY count DESC
                LIMIT ${limit}
            `;

            return rows.map((row) => ({
                id: row.id,
                term: row.term,
                count: Number(row.count),
                lastSearchedAt: row.last_searched_at ?? null,
            }));
        } catch (error) {
            console.error("Error fetching popular search terms:", error);
            return [];
        }
    }
}

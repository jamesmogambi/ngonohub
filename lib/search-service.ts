// lib/search-service.ts
import { adminDb } from "./firebase-admin";
import { FieldValue } from "firebase-admin/firestore";

const searchTermsCollection = adminDb.collection("search_terms");

export interface SearchTerm {
    id: string;
    term: string;
    count: number;
    lastSearchedAt: any;
}

export class SearchService {
    /**
     * Tracks a search term by incrementing its count in Firestore.
     * If the term doesn't exist, it's created.
     */
    static async trackSearchTerm(term: string): Promise<void> {
        if (!term || term.trim() === "") return;

        const normalizedTerm = term.trim().toLowerCase();
        const docRef = searchTermsCollection.doc(normalizedTerm);

        try {
            await docRef.set(
                {
                    term: term.trim(), // Keep original casing for display if we want, or just normalized
                    normalizedTerm,
                    count: FieldValue.increment(1),
                    lastSearchedAt: FieldValue.serverTimestamp(),
                },
                { merge: true },
            );
        } catch (error) {
            console.error("Error tracking search term:", error);
        }
    }

    /**
     * Retrieves the most searched terms.
     */
    static async getPopularSearchTerms(limit = 10): Promise<SearchTerm[]> {
        try {
            const snapshot = await searchTermsCollection
                .orderBy("count", "desc")
                .limit(limit)
                .get();

            return snapshot.docs.map((doc) => {
                const data = doc.data();
                return {
                    id: doc.id,
                    term: data.term || data.normalizedTerm,
                    count: data.count || 0,
                    lastSearchedAt: data.lastSearchedAt,
                } as SearchTerm;
            });
        } catch (error) {
            console.error("Error fetching popular search terms:", error);
            return [];
        }
    }
}

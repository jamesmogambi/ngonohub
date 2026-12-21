import EmptyList from "@/components/EmptyList";
import { searchVideosByPage } from "@/server-actions/video.action";
import VideoList from "../(videos)/videos/VideoList";
import Paginator from "@/components/Paginator";
import { Metadata } from "next";
import { SITE_NAME } from "@/lib/metadata";

export const dynamic = "force-dynamic";

// app/search/page.tsx - For Next.js 15
interface Prop {
    searchParams: Promise<{ q?: string; page?: string }>;
}

export async function generateMetadata({ searchParams }: Prop): Promise<Metadata> {
    const params = await searchParams;
    const query = params?.q || "";
    return {
        title: query ? `${query} - Search Results | ${SITE_NAME}` : `Search | ${SITE_NAME}`,
        description: query
            ? `Search results for "${query}" - Watch the best Kenyan porn videos matching your query on ${SITE_NAME}.`
            : `Search for Kenyan porn videos and local XXX content on ${SITE_NAME}.`,
        // Search result pages are parameter-based and should not be indexed
        robots: {
            index: false,
            follow: false,
        },
    };
}

export default async function SearchPage({ searchParams }: Prop) {
    // Await the searchParams Promise
    const params = await searchParams;

    const query = params?.q || "";
    const pageParam = params?.page;

    // Safe page parsing
    let page = 1;
    if (pageParam && !isNaN(parseInt(pageParam, 10))) {
        page = Math.max(1, parseInt(pageParam, 10));
    }

    // Only search if there's a query
    let res;
    if (query.trim()) {
        res = await searchVideosByPage(query, page, 20);
    } else {
        res = {
            data: [],
            currentPage: 1,
            hasNext: false,
            hasPrev: false,
            pageSize: 20,
            total: 0,
            totalPages: 0,
        };
    }

    const { data, currentPage, hasNext, hasPrev, pageSize, total, totalPages } = res;

    if (!data || data.length === 0) {
        return (
            <div className="min-h-screen">
                <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                    Search Results for {query || "Kenyan Porn Videos"}
                </h1>
                <p className="text-muted-foreground">No results found for "{query}"</p>
                <EmptyList />
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                Search Results for "{query}"
            </h1>
            <p className="text-muted-foreground mb-8">
                About {total} results found
            </p>
            <VideoList videos={data} />
            {totalPages > 1 && <Paginator totalPages={totalPages} />}
        </div>
    );
}

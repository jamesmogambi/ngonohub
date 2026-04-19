import EmptyList from "@/components/EmptyList";
import { searchVideosByPage } from "@/server-actions/video.action";
import VideoList from "../(videos)/videos/VideoList";
import Paginator from "@/components/Paginator";

// app/search/page.tsx - For Next.js 15
interface Prop {
  searchParams: Promise<{ q?: string; page?: string }>;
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

  const { data, currentPage, hasNext, hasPrev, pageSize, total, totalPages } =
    res;

  if (!data || data.length === 0) {
    return (
      <div className="min-h-screen">
        <EmptyList />
      </div>
    );
  }

  console.log(
    "Search results for query:",
    query,
    "Page:",
    currentPage,
    "Total Pages:",
    totalPages,
  );

  return (
    <div className="min-h-screen">
      <h2 className="text-xl font-semibold capitalize">
        {`${query} Porn Videos`}
      </h2>
      <VideoList videos={data} />
      {totalPages > 1 && (
        <Paginator totalPages={totalPages} currentPage={currentPage} />
      )}
    </div>
  );
}

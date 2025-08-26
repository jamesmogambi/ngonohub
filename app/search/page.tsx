// import { searchVideosFuzzy } from "@/lib/actions/search";
// import SearchInput from "@/components/SearchInput";
// import PaginationControls from "@/components/PaginationControls";

import { searchVideosFuzzy } from "@/actions/search";
import Paginator from "@/components/Paginator";
import VideoList from "../(videos)/videos/VideoList";
import EmptyList from "@/components/EmptyList";
{
  // searchParams: { q?: string; page?: string };
}
export default async function SearchPage({ searchParams }: any) {
  const query = searchParams.q || "";
  const page = parseInt(searchParams.page || "1", 10);

  const { data: videos, meta } = await searchVideosFuzzy({ query, page });
  console.log("search data", videos);

  if (!videos || videos.length === 0) {
    return (
      <div className="">
        <EmptyList />
      </div>
    );
  }
  return (
    <div className="min-h-screen">
      {/* <SearchInput initialQuery={query} /> */}
      <h2 className="text-xl font-semibold capitalize">
        {" "}
        "{query}" Porn Videos
      </h2>
      {/* // render VideoList */}
      {/* <PaginationControls meta={meta} query={query} /> */}
      <VideoList videos={videos} />
      <Paginator totalPages={meta.totalPages} />
    </div>
  );
}

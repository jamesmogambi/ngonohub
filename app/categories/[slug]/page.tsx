import { getVideosByCategory } from "@/actions/video";
import VideoList from "@/app/(videos)/videos/VideoList";
import Paginator from "@/components/Paginator";
import { formatSlugToTitle } from "@/lib/utils";
import React from "react";

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const { slug } = await params;
  const query = await searchParams;

  // get videos by vcategory and respective parameters
  const category = formatSlugToTitle(slug);
  console.log("category", category);
  const res = await getVideosByCategory({
    category,
    sortBy: query.sortBy || "latest-updates",
    page: Number(query.page) || 1,
  });

  console.log("videos-by-category", res);
  return (
    <div className="min-h-screen">
      <VideoList videos={res.videos} />
      <Paginator totalPages={res.totalPages} />
    </div>
  );
};

export default page;

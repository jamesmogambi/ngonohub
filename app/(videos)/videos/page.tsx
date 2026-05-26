import React from "react";
import VideoList from "./VideoList";
import { video } from "@/fixtures/video";
import { getVideos } from "@/actions/video";
import Paginator from "@/components/Paginator";

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const { slug } = await params;
  const query = await searchParams;

  const sortBy = query.sortBy || "latest-updates";
  const page = Number(query.page) || 1;

  // const res = await getVideos({ sortBy, page });
  const res: any = [];

  console.log("--latest videos--", res);

  if (!res || !res.videos) {
    return <div className="text-center">No videos found</div>;
  }
  return (
    <div className="min-h-screen">
      <VideoList videos={res.videos} />
      <Paginator totalPages={res.totalPages} />
    </div>
  );
};

export default page;

import React from "react";
import VideoList from "../(videos)/videos/VideoList";
import Paginator from "@/components/Paginator";
import { getUserWatchHistory } from "@/actions/history";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Porn Videos and Best Sex Movies - NaiPorn.com",
  description: "Nai-Porn.com",
};

const page = async ({
  // params,
  searchParams,
}: {
  // params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const query = await searchParams;
  const page = Number(query.page) || 1;

  const history = await getUserWatchHistory();

  return (
    <div className="min-h-screen">
      <h1>Watch History</h1>
      <VideoList videos={history} />
    </div>
  );
};

export default page;

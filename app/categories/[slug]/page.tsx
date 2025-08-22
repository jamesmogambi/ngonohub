import { getVideosByCategory } from "@/actions/video";
import VideoList from "@/app/(videos)/videos/VideoList";
import Paginator from "@/components/Paginator";
import { formatSlugToTitle } from "@/lib/utils";
import { Metadata, ResolvingMetadata } from "next";
import React from "react";

type Props = {
  params: Promise<{ slug: string; videoId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const { slug } = await params;

  // fetch data
  // const video = await getVideoById(videoId);

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || [];
  const formattedCategory = formatSlugToTitle(slug);
  return {
    title: `Best ${formattedCategory} Porn Videos and Free XXX clips`,
    // openGraph: {
    //   images: [
    //     `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?`,
    //     ...previousImages,
    //   ],
    // },
  };
}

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

  // TODO: FIX BUFFERING ISSUE FROM MONGODB
  console.log("videos-by-category", res);
  return (
    <div className="min-h-screen">
      <VideoList videos={res.videos} />
      <Paginator totalPages={res.totalPages} />
    </div>
  );
};

export default page;

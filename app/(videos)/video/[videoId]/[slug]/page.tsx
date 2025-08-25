import React from "react";
import VideoPlayer from "../../VideoPlayer";
import Comments from "../../Comments";
import RelatedVideos from "../../RelatedVideos";
import { getRelatedVideos, getVideoById } from "@/actions/video";
import { getComments } from "@/actions/comment";

import type { Metadata, ResolvingMetadata } from "next";
import { formatMetaDataTitle } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string; videoId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // read route params
  const { slug, videoId } = await params;

  // fetch data
  const video: any = await getVideoById(videoId);

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];

  return {
    title: formatMetaDataTitle(video.title),
    openGraph: {
      images: [
        `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?`,
        ...previousImages,
      ],
    },
  };
}

interface Prop {
  params: {
    slug: any;
    videoId: string;
  };
}
const page = async ({ params }: Prop) => {
  //get authenticated user

  // get video by id
  const video: any = await getVideoById(params?.videoId);

  console.log("single video ==", video);
  // get related videos
  const relatedVideos = await getRelatedVideos(video?.videoId);
  // get video comments
  const comments = await getComments({
    videoId: video?._id,
  });
  return (
    <div className="text-3xl">
      <VideoPlayer video={video} />
      <RelatedVideos className="mb-4" videos={relatedVideos} />
      <div className="my-8 ">
        <Comments videoId={video?._id} comments={comments.comments} />
      </div>
    </div>
  );
};

export default page;

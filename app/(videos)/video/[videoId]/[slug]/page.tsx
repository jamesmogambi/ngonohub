import React from "react";
import VideoPlayer from "../../VideoPlayer";
import Comments from "../../Comments";
import RelatedVideos from "../../RelatedVideos";
// import { getRelatedVideos, getVideoById } from "@/actions/video";
import { getComments } from "@/actions/comment";
import type { Metadata, ResolvingMetadata } from "next";
import { formatMetaDataTitle } from "@/lib/utils";
import { notFound } from "next/navigation";
import { getVideoById } from "@/server-actions/video.action";
import { Video } from "@/types/video";

type Props = {
  params: Promise<{ slug: string; videoId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  try {
    const { slug, videoId } = await params;
    const video = await getVideoById(videoId);

    if (!video) {
      return {
        title: "Video Not Found | KenyaTapes.com",
        description: "The requested video could not be found on KenyaTapes.com",
      };
    }

    const previousImages = (await parent).openGraph?.images || [];
    const thumbnailUrl = `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?time=5`;

    return {
      title: formatMetaDataTitle(video.title),
      description:
        video.title?.substring(0, 160) ||
        `Watch ${video.title} on KenyaTapes.com`,
      openGraph: {
        title: video.title,
        description: `Watch ${video.title} on KenyaTapes.com`,
        url: `https://kenyantapes.com/${slug}/${videoId}`,
        siteName: "KenyaTapes",
        images: [thumbnailUrl, ...previousImages],
        locale: "en_KE",
        type: "video.other",
      },
      twitter: {
        card: "player",
        site: "@kenyantapes",
        creator: "@kenyantapes",
        title: video.title,
        description: `Watch ${video.title} on KenyaTapes.com`,
        images: [thumbnailUrl],
        players: {
          playerUrl: `https://kenyantapes.com/embed/${videoId}`,
          streamUrl: `https://stream.mux.com/${video.muxPlaybackId}.m3u8`,
          width: 1280,
          height: 720,
        },
      },
      robots: {
        index: true,
        follow: true,
        "max-video-preview": 30,
        "max-image-preview": "large",
      },
      alternates: {
        canonical: `https://kenyantapes.com/${slug}/${videoId}`,
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Video | KenyaTapes.com",
      description: "Watch free Kenyan adult videos on KenyaTapes.com",
    };
  }
}

// ✅ FIXED: params is now typed as Promise
interface PageProps {
  params: Promise<{ slug: string; videoId: string }>;
}

const VideoPage = async ({ params }: PageProps) => {
  // ✅ Await params first
  const { videoId, slug } = await params;

  // Fetch video by id
  const video: any = await getVideoById(videoId);

  if (!video) {
    return notFound();
  }

  // Get related videos
  const relatedVideos = await getRelatedVideos(video?.videoId);

  // Get video comments
  const comments = await getComments({
    videoId: video?._id,
  });

  // Generate JSON-LD structured data (using the awaited values)
  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description || `Watch ${video.title} on KenyaTapes.com`,
    thumbnailUrl: `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg`,
    uploadDate: video.createdAt || new Date().toISOString(),
    duration: video.duration ? `PT${video.duration}` : "PT0M",
    contentUrl: `https://kenyantapes.com/api/video/${video._id}/stream`,
    embedUrl: `https://kenyantapes.com/embed/${videoId}`,
    interactionCount: video.views?.toString() || "0",
    regionsAllowed: "KE",
    isFamilyFriendly: "false",
    genre: video.category || "Adult",
    keywords: video.tags?.join(", ") || "",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://kenyantapes.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Videos",
        item: "https://kenyantapes.com/videos",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: video.title,
        item: `https://kenyantapes.com/${slug}/${videoId}`,
      },
    ],
  };

  return (
    <div className="text-3xl">
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <VideoPlayer video={video} />
      <RelatedVideos className="mb-4" videos={relatedVideos} />
      <div className="my-8">
        <Comments videoId={video?._id} comments={comments.comments} />
      </div>
    </div>
  );
};

export default VideoPage;

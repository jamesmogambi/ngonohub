// import React from "react";
// import VideoPlayer from "../../VideoPlayer";
// import Comments from "../../Comments";
// import RelatedVideos from "../../RelatedVideos";
// import { getRelatedVideos, getVideoById } from "@/actions/video";
// import { getComments } from "@/actions/comment";
// // import { getCategoryById } from "@/actions/categories";

// import type { Metadata, ResolvingMetadata } from "next";
// import { formatMetaDataTitle } from "@/lib/utils";
// import { notFound } from "next/navigation";

// type Props = {
//   params: Promise5<{ slug: string; videoId: string }>;
//   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
// };

// export async function generateMetadata(
//   { params }: Props,
//   parent: ResolvingMetadata,
// ): Promise<Metadata> {
//   try {
//     // read route params
//     const { slug, videoId } = await params;

//     // fetch video data
//     const video: any = await getVideoById(videoId);

//     if (!video) {
//       return {
//         title: "Video Not Found | KenyaTapes.com",
//         description: "The requested video could not be found on KenyaTapes.com",
//       };
//     }

//     // Fetch category info if available
//     // const category = video.categoryId
//     //   ? await getCategoryById(video.categoryId)
//     //   : null;

//     // Get previous images from parent
//     const previousImages = (await parent).openGraph?.images || [];

//     // Generate thumbnail URL
//     const thumbnailUrl = `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?time=5`;
//     const gifUrl = `https://image.mux.com/${video.muxPlaybackId}/animated.gif?`;

//     // Create video description
//     const videoDescription =
//       video.description ||
//       `Watch ${video.title} on KenyaTapes.com. ${video.duration || "Full length"} Kenyan adult video in HD quality. Free porn tube with the hottest local content.`;

//     // Format duration for metadata (PT format for schema)
//     const formatDuration = (duration: string) => {
//       if (!duration) return "PT0M";
//       // Convert your duration format to ISO 8601 duration
//       return `PT${duration}`;
//     };

//     // Generate keywords
//     const keywords = [
//       video.title,
//       video.category,
//       // category?.name,
//       "Kenya porn",
//       "KenyaTapes",
//       "Kenyan adult video",
//       "local sex tape",
//       "African porn",
//       "free porn Kenya",
//       "HD sex video",
//       ...(video.tags || []),
//       ...(video.actors || []),
//       ...(video.producers || []),
//       ...(video.categories || []),
//     ]
//       .filter(Boolean)
//       .join(", ");

//     return {
//       title: formatMetaDataTitle(video.title),
//       description: videoDescription.substring(0, 160),

//       // Keywords for search engines
//       keywords: keywords,

//       // Open Graph for social sharing
//       openGraph: {
//         title: video.title,
//         description: videoDescription.substring(0, 160),
//         url: `https://kenyantapes.com/${slug}/${videoId}`,
//         siteName: "KenyaTapes",
//         images: [
//           {
//             url: thumbnailUrl,
//             width: 1280,
//             height: 720,
//             alt: video.title,
//             type: "image/jpeg",
//             secureUrl: thumbnailUrl,
//           },
//           ...previousImages,
//         ],
//         videos: video.muxPlaybackId
//           ? [
//               {
//                 url: `https://stream.mux.com/${video.muxPlaybackId}.m3u8`,
//                 secureUrl: `https://stream.mux.com/${video.muxPlaybackId}.m3u8`,
//                 type: "video/mp4",
//                 width: 1920,
//                 height: 1080,
//               },
//             ]
//           : undefined,
//         locale: "en_KE",
//         type: "video.other",
//       },

//       // Twitter Card
//       twitter: {
//         card: "player",
//         site: "@kenyantapes",
//         creator: "@kenyantapes",
//         title: video.title,
//         description: videoDescription.substring(0, 200),
//         images: [thumbnailUrl],
//         players: {
//           playerUrl: `https://kenyantapes.com/embed/${videoId}`,
//           streamUrl: `https://stream.mux.com/${video.muxPlaybackId}.m3u8`,
//           width: 1280,
//           height: 720,
//         },
//       },

//       // Robots directives
//       robots: {
//         index: true,
//         follow: true,
//         "max-video-preview": 30, // Allow 30-second preview
//         "max-image-preview": "large",
//         "max-snippet": -1,
//       },

//       // Canonical URL
//       alternates: {
//         canonical: `https://kenyantapes.com/${slug}/${videoId}`,
//       },

//       // Additional metadata
//       other: {
//         "video-id": videoId,
//         "video-duration": video.duration || "0",
//         "video-views": video.views?.toString() || "0",
//         "video-category": video.categories.join("") || "Adult",
//         "video-upload-date": video.createdAt || new Date().toISOString(),
//         "video-actors": video.actors?.join(", ") || "",
//         "video-producer": video.producer || "KenyaTapes",
//         "video-quality": "HD",
//         "content-rating": "adult",
//         rating: "R-18",
//         "age-restriction": "18+",
//       },
//     };
//   } catch (error) {
//     console.error("Error generating metadata:", error);
//     return {
//       title: "Video | KenyaTapes.com",
//       description: "Watch free Kenyan adult videos on KenyaTapes.com",
//     };
//   }
// }

// interface Prop {
//   params: {
//     slug: any;
//     videoId: string;
//   };
// }

// const VideoPage = async ({ params }: Prop) => {
//   // Fetch video by id

//   const { videoId, slug } = await params;

//   const video: any = await getVideoById(videoId);

//   if (!video) {
//     return notFound();
//     // return (
//     //   <div className="text-center py-20">
//     //     <h1 className="text-3xl font-bold">Video Not Found</h1>
//     //     <p className="text-gray-500 mt-4">
//     //       The requested video could not be found.
//     //     </p>
//     //   </div>
//     // );
//   }

//   console.log("single video ==", video);

//   // Get category info
//   // const category = video.categoryId
//   //   ? await getCategoryById(video.categoryId)
//   //   : null;

//   // Get related videos
//   const relatedVideos = await getRelatedVideos(video?.videoId);

//   // Get video comments
//   const comments = await getComments({
//     videoId: video?._id,
//   });

//   // Generate JSON-LD structured data for video
//   const videoJsonLd = {
//     "@context": "https://schema.org",
//     "@type": "VideoObject",
//     name: video.title,
//     description: video.description || `Watch ${video.title} on KenyaTapes.com`,
//     thumbnailUrl: `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg`,
//     uploadDate: video.createdAt || new Date().toISOString(),
//     duration: video.duration ? `PT${video.duration}` : "PT0M",
//     contentUrl: `https://kenyantapes.com/api/video/${video._id}/stream`,
//     embedUrl: `https://kenyantapes.com/embed/${params.videoId}`,
//     interactionCount: video.views?.toString() || "0",
//     regionsAllowed: "KE",
//     isFamilyFriendly: "false",
//     genre: video.category || "Adult",
//     keywords: video.tags?.join(", ") || "",
//     author: {
//       "@type": "Organization",
//       name: video.uploader || "KenyaTapes",
//       url: "https://kenyantapes.com",
//     },
//     potentialAction: {
//       "@type": "WatchAction",
//       target: `https://kenyantapes.com/${params.slug}/${params.videoId}`,
//     },
//   };

//   // Generate breadcrumb structured data
//   const breadcrumbJsonLd = {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     itemListElement: [
//       {
//         "@type": "ListItem",
//         position: 1,
//         name: "Home",
//         item: "https://kenyantapes.com",
//       },
//       {
//         "@type": "ListItem",
//         position: 2,
//         name: "Videos",
//         item: "https://kenyantapes.com/videos",
//       },
//       {
//         "@type": "ListItem",
//         position: 3,
//         name: video.title,
//         item: `https://kenyantapes.com/${params.slug}/${params.videoId}`,
//       },
//     ],
//   };

//   return (
//     <div className="text-3xl">
//       {/* JSON-LD structured data */}
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
//       />
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
//       />

//       {/* Video schema for multiple players */}
//       <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{
//           __html: JSON.stringify({
//             "@context": "https://schema.org",
//             "@type": "MediaObject",
//             name: video.title,
//             contentUrl: `https://stream.mux.com/${video.muxPlaybackId}.m3U8`,
//             encodingFormat: "video/mp4",
//             width: "1920",
//             height: "1080",
//             duration: video.duration,
//             thumbnail: `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg`,
//           }),
//         }}
//       />

//       {/* Hidden metadata for crawlers */}
//       <div className="hidden" aria-hidden="true">
//         <span itemProp="videoId">{video._id}</span>
//         {/* <span itemProp="category">{category?.name || video.category}</span> */}
//         <span itemProp="views">{video.views}</span>
//         <span itemProp="uploadDate">{video.createdAt}</span>
//       </div>

//       {/* Video player */}
//       <VideoPlayer video={video} />

//       {/* Video title and metadata */}

//       {/* Related videos */}
//       <RelatedVideos className="mb-4" videos={relatedVideos} />

//       {/* Comments section */}
//       <div className="my-8">
//         <Comments videoId={video?._id} comments={comments.comments} />
//       </div>
//     </div>
//   );
// };

// export default VideoPage;

// // import React from "react";
// // import VideoPlayer from "../../VideoPlayer";
// // import Comments from "../../Comments";
// // import RelatedVideos from "../../RelatedVideos";
// // import { getRelatedVideos, getVideoById } from "@/actions/video";
// // import { getComments } from "@/actions/comment";

// // import type { Metadata, ResolvingMetadata } from "next";
// // import { formatMetaDataTitle } from "@/lib/utils";

// // type Props = {
// //   params: Promise<{ slug: string; videoId: string }>;
// //   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
// // };

// // export async function generateMetadata(
// //   { params }: Props,
// //   parent: ResolvingMetadata,
// // ): Promise<Metadata> {
// //   try {
// //     const { slug, videoId } = await params;
// //     const video: any = await getVideoById(videoId);

// //     if (!video) {
// //       return {
// //         title: "Video Not Found | KenyaTapes.com",
// //         description: "The requested video could not be found.",
// //       };
// //     }

// //     const previousImages = (await parent).openGraph?.images || [];
// //     const thumbnailUrl = `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?time=0`;

// //     return {
// //       title: formatMetaDataTitle(video.title),
// //       description:
// //         video.description?.substring(0, 160) ||
// //         `Watch ${video.title} on KenyaTapes.com`,

// //       openGraph: {
// //         title: video.title,
// //         description:
// //           video.description?.substring(0, 160) ||
// //           `Watch ${video.title} on KenyaTapes.com`,
// //         url: `https://kenyantapes.com/${slug}/${videoId}`,
// //         siteName: "KenyaTapes",
// //         images: [
// //           {
// //             url: thumbnailUrl,
// //             width: 1280,
// //             height: 720,
// //             alt: video.title,
// //           },
// //           ...previousImages,
// //         ],
// //         locale: "en_KE",
// //         type: "video.other",
// //       },

// //       twitter: {
// //         card: "summary_large_image",
// //         title: video.title,
// //         description:
// //           video.description?.substring(0, 200) ||
// //           `Watch ${video.title} on KenyaTapes.com`,
// //         images: [thumbnailUrl],
// //       },

// //       // REMOVED: The 'other' metadata that might be causing issues
// //       // REMOVED: Complex keywords that might have special characters

// //       robots: {
// //         index: true,
// //         follow: true,
// //       },

// //       alternates: {
// //         canonical: `https://kenyantapes.com/${slug}/${videoId}`,
// //       },
// //     };
// //   } catch (error) {
// //     return {
// //       title: "Video | KenyaTapes.com",
// //       description: "Watch free Kenyan adult videos",
// //     };
// //   }
// // }

// // interface Prop {
// //   params: {
// //     slug: any;
// //     videoId: string;
// //   };
// // }

// // const VideoPage = async ({ params }: Prop) => {
// //   const video: any = await getVideoById(params?.videoId);

// //   if (!video) {
// //     return <div>Video not found</div>;
// //   }

// //   const relatedVideos = await getRelatedVideos(video?.videoId);
// //   const comments = await getComments({
// //     videoId: video?._id,
// //   });

// //   // MOVED JSON-LD to a safer place - using next/script instead of direct script tags
// //   return (
// //     <>
// //       {/* Using next/script for JSON-LD - this is safer */}
// //       <script
// //         type="application/ld+json"
// //         dangerouslySetInnerHTML={{
// //           __html: JSON.stringify({
// //             "@context": "https://schema.org",
// //             "@type": "VideoObject",
// //             name: video.title,
// //             description: video.description || "",
// //             thumbnailUrl: `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg`,
// //             uploadDate:
// //               video.createdAt || new Date().toISOString().split("T")[0],
// //             duration: video.duration || "PT0M",
// //             contentUrl: `https://kenyantapes.com/api/video/${video._id}/stream`,
// //             regionsAllowed: "KE",
// //             isFamilyFriendly: "false",
// //           }),
// //         }}
// //       />

// //       <div className="text-3xl">
// //         <VideoPlayer video={video} />
// //         <RelatedVideos className="mb-4" videos={relatedVideos} />
// //         <div className="my-8">
// //           <Comments videoId={video?._id} comments={comments.comments} />
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default VideoPage;

import React from "react";
import VideoPlayer from "../../VideoPlayer";
import Comments from "../../Comments";
import RelatedVideos from "../../RelatedVideos";
import { getRelatedVideos, getVideoById } from "@/actions/video";
import { getComments } from "@/actions/comment";
import type { Metadata, ResolvingMetadata } from "next";
import { formatMetaDataTitle } from "@/lib/utils";
import { notFound } from "next/navigation";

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
    const video: any = await getVideoById(videoId);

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
        video.description?.substring(0, 160) ||
        `Watch ${video.title} on KenyaTapes.com`,
      openGraph: {
        title: video.title,
        description:
          video.description?.substring(0, 160) ||
          `Watch ${video.title} on KenyaTapes.com`,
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
        description:
          video.description?.substring(0, 200) ||
          `Watch ${video.title} on KenyaTapes.com`,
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

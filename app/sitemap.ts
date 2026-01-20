export const revalidate = 86400; // regenerate once per day
import { MetadataRoute } from "next";
import Video from "@/models/Video";
import { connectToDB } from "@/lib/mongoose";
import { convertToHyphenated, formatMetaDataTitle } from "@/lib/utils";

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return c;
    }
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.BASE_URL || "";

  await connectToDB();

  const videos = await Video.find({})
    .select(
      " title videoId thumbnail videoUrl muxPlaybackId  duration createdAt updatedAt",
    )
    .lean();

  const videoUrls = videos.map((video: any) => ({
    url: escapeXml(
      `${baseUrl}/video/${video.videoId}/${convertToHyphenated(video.title)}`,
    ),
    lastModified: new Date(video.updatedAt || video.createdAt),
    changeFrequency: "daily" as const,
    priority: 0.8,
    title: escapeXml(video.title),
    description: escapeXml(video.title),
    thumbnailUrl: `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg`,
    playerUrl: {
      url: `https://stream.mux.com/${video.muxPlaybackId}.m3u8`,
      allowEmbed: true,
    },
    duration: video.duration,
    publicationDate: video.createdAt,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: `${baseUrl}/videos`,
      lastModified: new Date(),
      priority: 0.9,
    },
    ...videoUrls,
  ];
}

// OPTION 2 - ALTERNATIVE IMPLEMENTATION
// import { MetadataRoute } from "next";
// import Video from "@/models/Video";
// import { connectToDB } from "@/lib/mongoose";

// export const revalidate = 86400;

// export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
//   const baseUrl = "https://yourdomain.com";

//   await connectToDB();

//   const videos = await Video.find({}).select("slug updatedAt").lean();

//   return videos.map((video) => ({
//     url: `${baseUrl}/videos/${video.slug}`,
//     lastModified: video.updatedAt,
//     changeFrequency: "weekly" as const,
//     priority: 0.8,
//   }));
// }

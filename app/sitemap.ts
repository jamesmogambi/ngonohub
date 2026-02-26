// export const revalidate = 86400; // regenerate once per day
// import { MetadataRoute } from "next";
// import Video from "@/models/Video";
// import { connectToDB } from "@/lib/mongoose";
// import { convertToHyphenated, formatMetaDataTitle } from "@/lib/utils";

// function escapeXml(unsafe: string): string {
//   return unsafe.replace(/[<>&'"]/g, (c) => {
//     switch (c) {
//       case "<":
//         return "&lt;";
//       case ">":
//         return "&gt;";
//       case "&":
//         return "&amp;";
//       case "'":
//         return "&apos;";
//       case '"':
//         return "&quot;";
//       default:
//         return c;
//     }
//   });
// }

// export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
//   const baseUrl = process.env.BASE_URL || "";

//   await connectToDB();

//   const videos = await Video.find({})
//     .select(
//       " title videoId thumbnail videoUrl muxPlaybackId  duration createdAt updatedAt",
//     )
//     .lean();

//   const videoUrls = videos.map((video: any) => ({
//     url: escapeXml(
//       `${baseUrl}/video/${video.videoId}/${convertToHyphenated(video.title)}`,
//     ),
//     lastModified: new Date(video.updatedAt || video.createdAt),
//     changeFrequency: "daily" as const,
//     priority: 0.8,
//     title: escapeXml(video.title),
//     description: escapeXml(video.title),
//     thumbnailUrl: `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg`,
//     playerUrl: {
//       url: `https://stream.mux.com/${video.muxPlaybackId}.m3u8`,
//       allowEmbed: true,
//     },
//     duration: video.duration,
//     publicationDate: video.createdAt,
//   }));

//   return [
//     {
//       url: baseUrl,
//       lastModified: new Date(),
//       priority: 1,
//     },
//     {
//       url: `${baseUrl}/videos`,
//       lastModified: new Date(),
//       priority: 0.9,
//     },
//     ...videoUrls,
//   ];
// }

// // OPTION 2 - ALTERNATIVE IMPLEMENTATION
// // import { MetadataRoute } from "next";
// // import Video from "@/models/Video";
// // import { connectToDB } from "@/lib/mongoose";

// // export const revalidate = 86400;

// // export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
// //   const baseUrl = "https://yourdomain.com";

// //   await connectToDB();

// //   const videos = await Video.find({}).select("slug updatedAt").lean();

// //   return videos.map((video) => ({
// //     url: `${baseUrl}/videos/${video.slug}`,
// //     lastModified: video.updatedAt,
// //     changeFrequency: "weekly" as const,
// //     priority: 0.8,
// //   }));
// // }

export const revalidate = 86400; // regenerate once per day
import { MetadataRoute } from "next";
import Video from "@/models/Video";
import { connectToDB } from "@/lib/mongoose";
import { convertToHyphenated } from "@/lib/utils";
import Category from "@/models/Category";

// function sanitizeForXml(str: string): string {
//   if (!str) return "";

//   // Remove or replace characters that are invalid in XML 1.0
//   // This includes most control characters and invalid Unicode ranges
//   return str
//     .replace(/[^\x09\x0A\x0D\x20-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]/g, "")
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&apos;");
// }

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : process.env.NEXT_PUBLIC_BASE_URL || "https://kenyantapes.com";
  await connectToDB();

  const videos = await Video.find({})
    .select("title videoId createdAt updatedAt")
    .lean();

  // Static URLs
  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/2257`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: `${baseUrl}/dmca`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.1,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.1,
    },
  ];

  // Video URLs - properly sanitized
  const videoUrls: MetadataRoute.Sitemap = videos.map((video: any) => {
    // Create a URL-safe slug from the title
    const slug = encodeURIComponent(video.title);

    return {
      url: `${baseUrl}/video/${video.videoId}/${slug}`,
      lastModified: new Date(video.updatedAt || video.createdAt),
      changeFrequency: "daily",
      priority: 0.8,
    };
  });

  // Fetch all categories
  const categories = await Category.find({})
    .select("name createdAt updatedAt")
    .lean();

  // Category URLs - Main category pages
  const categoryUrls: MetadataRoute.Sitemap = categories.map(
    (category: any) => {
      // Create a URL-safe slug from the category name
      const categorySlug = encodeURIComponent(
        convertToHyphenated(category.name),
      );

      return {
        url: `${baseUrl}/categories/${categorySlug}`,
        lastModified: new Date(category.updatedAt || category.createdAt),
        changeFrequency: "weekly",
        priority: 0.7,
      };
    },
  );

  return [
    ...staticUrls,
    ...videoUrls,
    ...categoryUrls,
    // ...categoryPaginatedUrls,
  ];
}

import { MetadataRoute } from "next";
import { NextResponse } from "next/server";
import { convertToHyphenated } from "@/lib/utils";
import { VideoService } from "@/lib/video-service";
import { getAllCategories } from "@/server-actions/category.action";
import { SearchService } from "@/lib/search-service";

export const revalidate = 86400;

export async function GET(request: Request) {
    const url = new URL(request.url);
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || url.host;
    const proto = request.headers.get("x-forwarded-proto") || url.protocol.replace(/:$/, "");
    const baseUrl = `${proto}://${host}`;

    const videos = await VideoService.getAllVideosForSitemap();

    const staticUrls: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 1,
        },
        {
            url: `${baseUrl}/information/terms`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}/information/privacy`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}/information/dcma`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.1,
        },
        {
            url: `${baseUrl}/information/2257`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.1,
        },
    ];

    const videoUrls: MetadataRoute.Sitemap = videos.map((video: any) => {
        const slug = encodeURIComponent(video.title);
        return {
            url: `${baseUrl}/video/${video.videoId}/${slug}`,
            lastModified: new Date(video.updatedAt || video.createdAt),
            changeFrequency: "daily",
            priority: 0.8,
        };
    });

    const categoriesRes = await getAllCategories();
    const categories = categoriesRes.success ? categoriesRes.data || [] : [];

    const categoryUrls: MetadataRoute.Sitemap = (
        Array.isArray(categories) ? categories : [categories]
    ).map((category: any) => {
        const categorySlug = encodeURIComponent(convertToHyphenated(category.name));
        return {
            url: `${baseUrl}/categories/${categorySlug}`,
            lastModified: new Date(category.updatedAt || category.createdAt),
            changeFrequency: "weekly",
            priority: 0.7,
        };
    });

    const popularSearchTerms = await SearchService.getPopularSearchTerms(20);
    const searchTermUrls: MetadataRoute.Sitemap = popularSearchTerms.map((term) => ({
        url: `${baseUrl}/search?q=${encodeURIComponent(term.term)}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: 0.5,
    }));

    const sitemap = [
        ...staticUrls,
        ...videoUrls,
        ...categoryUrls,
        ...searchTermUrls,
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((item) => `  <url>
    <loc>${escapeXml(item.url)}</loc>
    <lastmod>${safeDateISO(item.lastModified)}</lastmod>
    <changefreq>${item.changeFrequency}</changefreq>
    <priority>${item.priority}</priority>
  </url>`).join("\n")}
</urlset>`;

    return new NextResponse(xml, {
        headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
        },
    });
}

function escapeXml(unsafe: string): string {
    if (!unsafe) return "";
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function safeDateISO(date: any): string {
    if (!date) return new Date().toISOString();
    const d = new Date(date);
    if (isNaN(d.getTime())) return new Date().toISOString();
    return d.toISOString();
}

// app/sitemap.xml/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = `${process.env.BASE_URL}`;

  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
    <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <sitemap>
        <loc>${baseUrl}/sitemap-videos.xml</loc>
      </sitemap>
      <sitemap> 
        <loc>${baseUrl}/sitemap-pages.xml</loc>
      </sitemap>
      <sitemap>
        <loc>${baseUrl}/sitemap-categories.xml</loc>
      </sitemap>
      <sitemap>
        <loc>${baseUrl}/sitemap-playlists.xml</loc>
      </sitemap>
    </sitemapindex>`;

  return new NextResponse(sitemapIndex, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}

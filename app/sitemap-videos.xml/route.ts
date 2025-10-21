// app/sitemap-videos.xml/route.ts
import { getAllVideos } from '@/actions/video';
import { convertToHyphenated, formatMetaDataTitle } from '@/lib/utils';
import { NextResponse } from 'next/server';



export async function GET() {
  const baseUrl = `${process.env.BASE_URL}`;


  // Replace this with real DB or API fetch
  const res = await getAllVideos()

  const urls = res?.videos.map((video) => {
      const slugName = convertToHyphenated(video.title);
    
    return `
      <url>
        <loc>${baseUrl}/video/${video.videoId}/${formatMetaDataTitle(slugName)}</loc>
        <lastmod>${video.updatedAt}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.7</priority>
      </url>`;
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${urls.join('')}
    </urlset>`;

  return new NextResponse(sitemap, {
    headers: { 'Content-Type': 'application/xml' },
  });
}

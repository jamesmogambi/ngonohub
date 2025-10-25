// app/sitemap-pages.xml/route.ts
import { NextResponse } from 'next/server';


// this handles static pages
export async function GET() {
  const baseUrl = `${process.env.BASE_URL}`;


  const pages = [
    '/',
    '/categories',
    '/information/dcma',
    '/information/terms',
    '/information/privacy',
    '/information/2257',
    '/information/support',
    '/playlists',
    '/videos?sortBy=top-rated&amp;page=1',
    '/videos?sortBy=most-popular&amp;page=1'
  ];

  const urls = pages.map((path) => {
    return `
      <url>
        <loc>${baseUrl}${path}</loc>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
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

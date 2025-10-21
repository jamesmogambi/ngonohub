// app/sitemap-categories.xml/route.ts
import { NextResponse } from 'next/server';
import { getPublicPlaylists } from '@/actions/playlist';

import { convertToHyphenated } from '@/lib/utils';


export async function GET() {
  const baseUrl = `${process.env.BASE_URL}`;


  // Replace this with real DB or API fetch
    const res: any = await getPublicPlaylists();
  
const {playlists}= res
  const urls = playlists.map((playlist:any) => {

    const {title, _id}= playlist

      const playListSlug = convertToHyphenated(title);
    
    return `
      <url>
        <loc>${baseUrl}/playlists/${_id}/${playListSlug}</loc>
        <lastmod>${playlist.updatedAt}</lastmod>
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

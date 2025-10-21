import { convertToHyphenated } from '@/lib/utils';
// app/sitemap-categories.xml/route.ts
import { getAllCategories } from '@/actions/categories';
import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = `${process.env.BASE_URL}`;


  // Replace this with real DB or API fetch
//   const posts = await fetch(`${baseUrl}/api/get-blog-slugs`).then(res => res.json());
  const categories = await getAllCategories()

  const urls = categories.map((category) => {
    return `
      <url>
        <loc>${baseUrl}/categories/${convertToHyphenated(category.name)}?sortBy=latest-updates&page=1</loc>
        <lastmod>${category.updatedAt}</lastmod>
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

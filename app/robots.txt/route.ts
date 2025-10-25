


// app/robots.txt/route.ts

export async function GET() {
  const baseUrl = process.env.BASE_URL;

  if (!baseUrl) {
    return new Response('BASE_URL not set', { status: 500 });
  }

  const content = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml  
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}

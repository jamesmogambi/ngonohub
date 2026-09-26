import { MetadataRoute } from "next";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const url = new URL(request.url);
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || url.host;
    const proto = request.headers.get("x-forwarded-proto") || url.protocol.replace(/:$/, "");
    const baseUrl = `${proto}://${host}`;

    const robots: MetadataRoute.Robots = {
        rules: [
            {
                userAgent: "OAI-SearchBot",
                allow: [
                    "/",
                    "/video/*",
                    "/videos/*",
                    "/categories/*",
                    "/search/*",
                    "/tags/*",
                    "/playlists/*",
                ],
                disallow: [
                    "/api/",
                    "/_next/",
                    "/auth/",
                    "/signup",
                    "/login",
                    "/reset-password",
                    "/restore-password",
                    "/verify-email",
                    "/history/",
                    "/favorites/",
                    "/watch-later/",
                    "/profile/",
                    "/settings/",
                    "/admin/",
                    "/dashboard/",
                    "/moderation/",
                    "/reports/",
                    "/advertising/",
                ],
                crawlDelay: 1,
            },
            {
                userAgent: "PerplexityBot",
                allow: ["/", "/video/*", "/videos/*", "/categories/*", "/search/*", "/tags/*"],
                disallow: [
                    "/api/",
                    "/_next/",
                    "/auth/",
                    "/signup",
                    "/login",
                    "/history/",
                    "/favorites/",
                    "/profile/",
                    "/settings/",
                    "/admin/",
                    "/dashboard/",
                ],
                crawlDelay: 1,
            },
            {
                userAgent: "Claude-SearchBot",
                allow: ["/", "/video/*", "/videos/*", "/categories/*", "/search/*", "/tags/*"],
                disallow: [
                    "/api/",
                    "/_next/",
                    "/auth/",
                    "/signup",
                    "/login",
                    "/history/",
                    "/favorites/",
                    "/profile/",
                    "/settings/",
                    "/admin/",
                    "/dashboard/",
                ],
                crawlDelay: 1,
            },
            {
                userAgent: "ChatGPT-User",
                allow: ["/", "/video/*", "/videos/*", "/categories/*", "/search/*", "/tags/*"],
                disallow: [
                    "/api/",
                    "/_next/",
                    "/auth/",
                    "/signup",
                    "/login",
                    "/history/",
                    "/favorites/",
                    "/profile/",
                    "/settings/",
                    "/admin/",
                    "/dashboard/",
                ],
                crawlDelay: 1,
            },
            {
                userAgent: "ClaudeBot",
                allow: ["/", "/video/*", "/videos/*", "/categories/*", "/search/*", "/tags/*"],
                disallow: [
                    "/api/",
                    "/_next/",
                    "/auth/",
                    "/signup",
                    "/login",
                    "/admin/",
                    "/dashboard/",
                ],
                crawlDelay: 1,
            },
            {
                userAgent: "GPTBot",
                disallow: ["/", "/_next/", "/api/"],
            },
            {
                userAgent: "CCBot",
                disallow: ["/", "/_next/", "/api/"],
            },
            {
                userAgent: "Bytespider",
                disallow: ["/", "/_next/", "/api/"],
            },
            {
                userAgent: "Amazonbot",
                disallow: ["/", "/_next/", "/api/"],
            },
            {
                userAgent: "Google-Extended",
                allow: ["/", "/video/*", "/videos/*", "/categories/*", "/search/*", "/tags/*"],
                disallow: [
                    "/api/",
                    "/_next/",
                    "/auth/",
                    "/signup",
                    "/login",
                    "/history/",
                    "/favorites/",
                    "/profile/",
                    "/settings/",
                    "/admin/",
                    "/dashboard/",
                ],
                crawlDelay: 1,
            },
            {
                userAgent: "Bingbot",
                allow: ["/", "/video/*", "/videos/*", "/categories/*", "/search/*", "/tags/*"],
                disallow: [
                    "/api/",
                    "/_next/",
                    "/auth/",
                    "/signup",
                    "/login",
                    "/history/",
                    "/favorites/",
                    "/profile/",
                    "/settings/",
                    "/admin/",
                    "/dashboard/",
                ],
                crawlDelay: 1,
            },
            {
                userAgent: "*",
                allow: [
                    "/",
                    "/*.html",
                    "/video/*",
                    "/videos/*",
                    "/categories/*",
                    "/search/*",
                    "/tags/*",
                    "/playlists/*",
                ],
                disallow: [
                    "/api/",
                    "/_next/",
                    "/static/",
                    "/images/",
                    "/auth/",
                    "/signup",
                    "/login",
                    "/reset-password",
                    "/restore-password",
                    "/verify-email",
                    "/password-code-verification",
                    "/history/",
                    "/favorites/",
                    "/watch-later/",
                    "/playlists/create/",
                    "/playlists/edit/",
                    "/members/*/edit",
                    "/members/*/settings",
                    "/profile/",
                    "/settings/",
                    "/admin/",
                    "/dashboard/",
                    "/moderation/",
                    "/reports/",
                    "/advertising/",
                ],
                crawlDelay: 3,
            },
            {
                userAgent: "Googlebot",
                allow: [
                    "/",
                    "/video/*",
                    "/videos/*",
                    "/categories/*",
                    "/search/*",
                    "/tags/*",
                    "/playlists/*",
                ],
                disallow: [
                    "/api/",
                    "/_next/",
                    "/static/",
                    "/auth/",
                    "/signup",
                    "/login",
                    "/reset-password",
                    "/restore-password",
                    "/verify-email",
                    "/history/",
                    "/favorites/",
                    "/watch-later/",
                    "/playlists/create/",
                    "/playlists/edit/",
                    "/members/*/edit",
                    "/admin/",
                    "/dashboard/",
                    "/advertising/",
                ],
                crawlDelay: 1.5,
            },
            {
                userAgent: "Googlebot-Image",
                allow: [
                    "/*.jpg",
                    "/*.jpeg",
                    "/*.png",
                    "/*.webp",
                    "/*.gif",
                    "/*.avif",
                    "/_next/image*",
                ],
                disallow: ["/static/", "/images/", "/api/"],
                crawlDelay: 5,
            },
            {
                userAgent: "Googlebot-Video",
                allow: ["/video/*", "/videos/*", "/playlists/*", "/*.mp4", "/*.webm", "/*.m3u8"],
                disallow: ["/_next/", "/api/", "/auth/", "/admin/"],
                crawlDelay: 3,
            },
            {
                userAgent: "Twitterbot",
                allow: ["/", "/video/*", "/videos/*", "/categories/*", "/tags/*"],
                disallow: ["/api/", "/_next/", "/auth/", "/admin/", "/dashboard/"],
                crawlDelay: 1,
            },
            {
                userAgent: "facebookexternalhit",
                allow: ["/", "/video/*", "/videos/*", "/categories/*"],
                disallow: ["/api/", "/_next/", "/auth/", "/admin/"],
                crawlDelay: 1,
            },
            {
                userAgent: "SemrushBot",
                allow: ["/", "/video/*", "/videos/*", "/categories/*", "/tags/*"],
                disallow: ["/api/", "/_next/", "/static/", "/auth/", "/admin/", "/dashboard/"],
                crawlDelay: 2,
            },
            {
                userAgent: "AhrefsBot",
                allow: ["/", "/video/*", "/videos/*", "/categories/*", "/tags/*"],
                disallow: ["/api/", "/_next/", "/static/", "/auth/", "/admin/", "/dashboard/"],
                crawlDelay: 2,
            },
            {
                userAgent: "MegaIndex.ru",
                disallow: ["/"],
            },
            {
                userAgent: "DataForSeoBot",
                disallow: ["/"],
            },
            {
                userAgent: "ZoominfoBot",
                disallow: ["/"],
            },
        ],
        sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/sitemap-video.xml`],
        host: baseUrl,
    };

    const lines: string[] = [];
    for (const rule of (robots.rules as Array<{
        userAgent: string;
        allow?: string[];
        disallow?: string[];
        crawlDelay?: number;
    }>)) {
        lines.push(`User-agent: ${rule.userAgent}`);
        if (rule.allow) {
            for (const path of rule.allow) {
                lines.push(`Allow: ${path}`);
            }
        }
        if (rule.disallow) {
            for (const path of rule.disallow) {
                lines.push(`Disallow: ${path}`);
            }
        }
        if (rule.crawlDelay !== undefined) {
            lines.push(`Crawl-delay: ${rule.crawlDelay}`);
        }
        lines.push("");
    }
    if (robots.sitemap) {
        for (const sm of robots.sitemap) {
            lines.push(`Sitemap: ${sm}`);
        }
    }
    if (robots.host) {
        lines.push(`Host: ${robots.host}`);
    }

    const body = lines.join("\n").trimEnd() + "\n";

    return new NextResponse(body, {
        headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "no-store, max-age=0, must-revalidate",
        },
    });
}

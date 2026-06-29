// app/robots.ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    const baseUrl = "https://xxx.kenyadesires.com";

    return {
        rules: [
            // ============================================
            // AI SEARCH BOTS - PRIORITY ACCESS
            // ============================================
            {
                userAgent: "OAI-SearchBot", // ChatGPT search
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
                userAgent: "PerplexityBot", // Perplexity AI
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
                userAgent: "Claude-SearchBot", // Claude AI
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
                userAgent: "ChatGPT-User", // ChatGPT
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
                userAgent: "Google-Extended", // Google's AI crawler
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
                userAgent: "Bingbot", // Bing (powers Copilot)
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

            // ============================================
            // MAIN CRAWLER
            // ============================================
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
                    // System & API
                    "/api/",
                    "/_next/",
                    "/static/",
                    "/images/",

                    // Authentication
                    "/auth/",
                    "/signup",
                    "/login",
                    "/reset-password",
                    "/restore-password",
                    "/verify-email",
                    "/password-code-verification",

                    // Private user content
                    "/history/",
                    "/favorites/",
                    "/watch-later/",
                    "/playlists/create/",
                    "/playlists/edit/",
                    "/members/*/edit",
                    "/members/*/settings",
                    "/profile/",
                    "/settings/",

                    // Admin
                    "/admin/",
                    "/dashboard/",
                    "/moderation/",
                    "/reports/",

                    // Advertising
                    "/advertising/",
                ],
                crawlDelay: 3,
            },

            // ============================================
            // GOOGLEBOT (remains unchanged)
            // ============================================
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

            // ============================================
            // GOOGLEBOT IMAGE
            // ============================================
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

            // ============================================
            // GOOGLEBOT VIDEO
            // ============================================
            {
                userAgent: "Googlebot-Video",
                allow: ["/video/*", "/videos/*", "/playlists/*", "/*.mp4", "/*.webm", "/*.m3u8"],
                disallow: ["/_next/", "/api/", "/auth/", "/admin/"],
                crawlDelay: 3,
            },

            // ============================================
            // SOCIAL MEDIA BOTS
            // ============================================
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

            // ============================================
            // SEO TOOLS (good for visibility)
            // ============================================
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

            // ============================================
            // BLOCK ONLY HARMFUL BOTS
            // ============================================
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
}

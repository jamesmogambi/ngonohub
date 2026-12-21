import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/metadata";

/**
 * Crawler configuration.
 *
 * Default policy:
 *  - Search / answer engines: ALLOWED to index and cite public pages.
 *  - Training / full-text scraping bots: BLOCKED by default.
 *    Flip `allowTrainingBots` to true ONLY with explicit approval.
 *
 * Paths are kept in sync with the site's public routes.
 */
const PUBLIC_ALLOW = ["/", "/video/*", "/videos/*", "/categories/*", "/tags/*", "/playlists/*", "/search/*"];

const SEARCH_ALLOW = ["/", "/video/*", "/videos/*", "/categories/*", "/tags/*", "/playlists/*"];

const PRIVATE_DISALLOW = [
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
    "/members/*/edit",
    "/members/*/settings",
    "/profile/",
    "/settings/",
    "/admin/",
    "/dashboard/",
    "/moderation/",
    "/reports/",
    "/advertising/",
];

const TRAINING_DISALLOW_ALL = ["/"];

/** Set to true ONLY if you explicitly accept training/scraping by these bots. */
export const allowTrainingBots = false;

export default function robots(): MetadataRoute.Robots {
    const baseUrl = getBaseUrl();

    const rules: MetadataRoute.Robots["rules"] = [
        // AI answer / search assistants — allow public pages for citation
        { userAgent: "OAI-SearchBot", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },
        { userAgent: "ChatGPT-User", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },
        { userAgent: "PerplexityBot", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },
        { userAgent: "ClaudeBot", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },
        { userAgent: "Google-Extended", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },
        { userAgent: "Applebot-Extended", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },

        // Standard search crawlers
        { userAgent: "Googlebot", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },
        { userAgent: "Googlebot-Image", allow: ["/*.{jpg,jpeg,png,webp,gif,avif}"], disallow: ["/static/", "/images/", "/api/"] },
        { userAgent: "Bingbot", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },
        { userAgent: "Twitterbot", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },
        { userAgent: "facebookexternalhit", allow: SEARCH_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 1 },

        // Training / scraping bots — blocked unless explicitly allowed
        ...(allowTrainingBots
            ? []
            : [
                  { userAgent: "GPTBot", disallow: TRAINING_DISALLOW_ALL },
                  { userAgent: "CCBot", disallow: TRAINING_DISALLOW_ALL },
                  { userAgent: "Bytespider", disallow: TRAINING_DISALLOW_ALL },
                  { userAgent: "Amazonbot", disallow: TRAINING_DISALLOW_ALL },
              ]),

        // Fallback
        { userAgent: "*", allow: PUBLIC_ALLOW, disallow: PRIVATE_DISALLOW, crawlDelay: 2 },
    ];

    return {
        rules,
        sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/sitemap-video.xml`],
        host: baseUrl,
    };
}
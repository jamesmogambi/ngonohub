import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://kenyantapes.com";

    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: [
                "/api/",
                "/members/",
                "/restore-password",
                "/reset-password",
                "/verify-email",
                "/password-code-verification",
            ],
        },
        sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/sitemap-video.xml`],
    };
}

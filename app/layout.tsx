// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SideBar from "../components/SidaBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryList from "@/components/CategoryList";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";
import React, { Suspense } from "react";
import ScrollToTop from "@/components/ScrollToTop";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// ============================================
// OPTIMIZED METADATA FOR AI & SEARCH
// ============================================
export const metadata: Metadata = {
    title: {
        default: "Kenya Desires XXX | Best Kenyan Free Porn Videos & Local XXX Content ",
        template: "%s | Kenya Desires XXX",
    },
    description:
        "Watch the best Kenyan free porn videos, exclusive local XXX content, and premium African porn. High-quality HD videos from Kenya and across East Africa. Updated daily.",
    metadataBase: new URL("https://xxx.kenyadesires.com"),
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Kenya Desires XXX - Best Kenyan Free Porn Videos & Local Content",
        description:
            "Watch exclusive Kenyan free porn content, local XXX videos, and premium African porn in HD quality. Updated daily with fresh content.",
        url: "https://xxx.kenyadesires.com",
        siteName: "Kenya Desires XXX",
        images: [
            {
                url: "/opengraph-image.jpg",
                width: 1200,
                height: 630,
                alt: "Kenya Desires XXX - Premium Kenyan Free Porn Videos",
                type: "image/jpeg",
            },
        ],
        locale: "en_US",
        type: "website",
        videos: [
            {
                url: "https://xxx.kenyadesires.com/og-video.mp4",
                width: 1280,
                height: 720,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        site: "@kenyadesires",
        creator: "@kenyadesires",
        title: "Kenya Desires XXX - Best Kenyan Free Porn Videos & Local Content",
        description:
            "Watch exclusive Kenyan free porn content, local XXX videos, and premium African porn in HD quality.",
        images: {
            url: "/opengraph-image.jpg",
            alt: "Kenya Desires XXX - Premium Kenyan Free Porn Videos",
        },
    },
    robots: {
        index: true,
        follow: true,
        nocache: false,
        "max-snippet": 50,
        "max-image-preview": "large",
        "max-video-preview": -1,
        googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
        },
    },
    verification: {
        google: "google-site-verification-placeholder",
    },
    keywords: [
        "Kenyan porn",
        "Kenya free porn videos",
        "African XXX",
        "local Kenyan content",
        "Kenya desires",
        "African porn videos",
        "Kenyan sex videos",
        "East African free porn content",
        "Kenya leaks",
        "Nairobi free porn videos",
        "Mombasa XXX",
        "Kenyan amateur porn",
        "African free porn entertainment",
        "Kenya HD videos",
        "local Kenyan sex videos",
    ],
    category: "free porn entertainment",
    authors: [{ name: "KenyaDesires" }],
    creator: "Kenya Desires",
    publisher: "Kenya Desires",
    // themeColor: "#ff0000",
    appleWebApp: {
        capable: true,
        title: "Kenya Desires XXX",
        statusBarStyle: "black-translucent",
    },
    manifest: "/manifest.json",
    other: {
        "X-Robots-Tag":
            "index, follow, max-snippet:50, max-image-preview:large, max-video-preview:-1",
        googlebot: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
        "AI-Crawler-Access": "allow",
        "Content-Type": "video platform",
        "free-porn-content": "true",
        rating: "R-18",
    },
};

// ============================================
// ROOT LAYOUT WITH DYNAMIC FAVICON SUPPORT
// ============================================
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html lang="en" dir="ltr">
                <head>
                    {/* ============================================
                        PRECONNECT & DNS PREFETCH - Performance
                        ============================================ */}
                    <link rel="preconnect" href="https://image.mux.com" />
                    <link rel="dns-prefetch" href="https://image.mux.com" />
                    <link rel="preconnect" href="https://cdn.sanity.io" />
                    <link rel="dns-prefetch" href="https://cdn.sanity.io" />

                    {/* ============================================
                        DYNAMIC FAVICON - Next.js will use app/icon.tsx
                        ============================================ */}
                    {/* Next.js automatically handles /icon.tsx for modern browsers */}
                    {/* Fallback for older browsers */}
                    <link rel="icon" href="/favicon.ico" sizes="any" />

                    {/* Apple Touch Icon - iOS devices */}
                    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

                    {/* Android Chrome - uses manifest.json */}
                    <link rel="manifest" href="/manifest.json" />

                    {/* ============================================
                        ADDITIONAL META TAGS - AI & Search
                        ============================================ */}
                    {/* Content rating for AI categorization */}
                    <meta name="rating" content="free porn" />
                    <meta name="distribution" content="global" />
                    <meta
                        name="robots"
                        content="index, follow, max-snippet:50, max-image-preview:large, max-video-preview:-1"
                    />

                    {/* Geo targeting for local search */}
                    <meta name="geo.region" content="KE" />
                    <meta name="geo.placename" content="Kenya" />
                    <meta name="geo.position" content="-1.286389;36.817223" />
                    <meta name="ICBM" content="-1.286389, 36.817223" />

                    {/* AI crawler specific meta tags */}
                    <meta name="OAI-SearchBot" content="index, follow" />
                    <meta name="PerplexityBot" content="index, follow" />

                    {/* Additional meta for better categorization */}
                    <meta name="content-type" content="free porn video platform" />
                    <meta name="platform" content="free porn entertainment" />
                    <meta name="video-platform" content="true" />
                    <meta name="has-video" content="true" />

                    {/* ============================================
                        JSON-LD SCHEMA - Critical for AI understanding
                        ============================================ */}
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "WebSite",
                                name: "Kenya Desires XXX",
                                url: "https://xxx.kenyadesires.com",
                                description:
                                    "Premium Kenyan free porn videos and local XXX content",
                                potentialAction: {
                                    "@type": "SearchAction",
                                    target: "https://xxx.kenyadesires.com/search?q={search_term_string}",
                                    "query-input": "required name=search_term_string",
                                },
                                isFamilyFriendly: false,
                                contentRating: "R-18",
                                audience: {
                                    "@type": "Audience",
                                    audienceType: "free porn viewers",
                                },
                                inLanguage: "en",
                                sameAs: [
                                    "https://twitter.com/kenyadesires",
                                    // Add your social media URLs here
                                ],
                            }),
                        }}
                    />

                    {/* Video Platform Schema */}
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "CollectionPage",
                                name: "Kenya Desires XXX Video Collection",
                                description:
                                    "Premium Kenyan free porn videos and local XXX content",
                                about: {
                                    "@type": "Thing",
                                    name: "Kenyan Free Porn Entertainment",
                                },
                                hasPart: {
                                    "@type": "VideoObject",
                                    name: "Kenyan Free Porn Videos",
                                    description: "Exclusive Kenyan free porn content in HD",
                                    thumbnailUrl:
                                        "https://xxx.kenyadesires.com/opengraph-image.jpg",
                                    contentUrl: "https://xxx.kenyadesires.com",
                                    uploadDate: new Date().toISOString(),
                                    duration: "PT10M",
                                    contentRating: "R-18",
                                },
                            }),
                        }}
                    />
                </head>
                <body
                    className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen h-screen flex-1 flex-row overflow-y-hidden`}
                >
                    <main id="page-top" className="flex-1 overflow-y-auto">
                        <div className="p-6 px-8 flex-1">
                            <Header />
                            <CategoryList className="mt-8 mb-6" />
                            <div className="">
                                <Suspense fallback={null}>
                                    <ScrollToTop />
                                </Suspense>
                                {children}
                            </div>
                            <Footer />
                        </div>
                    </main>

                    <SideBar className="order-first overflow-y-auto" />
                    <Toaster
                        className="bg-purple-darker text-light"
                        position="top-right"
                        duration={10000}
                    />
                </body>
            </html>
        </ClerkProvider>
    );
}

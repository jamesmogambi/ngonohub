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
import { getAllKeywords, getGlobalDescription, getGlobalOgDescription } from "@/lib/metadata";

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
        default:
            "Kenya Desires XXX | Best Free HD Porn Videos & Local XXX Content From Kenya, Tanzania, Uganda, South Africa, India, USA, Brazil",
        template: "%s | Kenya Desires XXX",
    },
    description: getGlobalDescription(),
    metadataBase: new URL("https://xxx.kenyadesires.xyz"),
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Kenya Desires XXX - Best Free Porn Videos & Local Content",
        description: getGlobalOgDescription(),
        url: "https://xxx.kenyadesires.xyz",
        siteName: "Kenya Desires XXX",
        images: [
            {
                url: "/opengraph-image.jpg",
                width: 1200,
                height: 630,
                alt: "Kenya Desires XXX - Premium Free Porn Videos From Kenya, Uganda, South Africa, India, USA, Brazil",
                type: "image/jpeg",
            },
        ],
        locale: "en_US",
        type: "website",
        videos: [
            {
                url: "https://xxx.kenyadesires.xyz/og-video.mp4",
                width: 1280,
                height: 720,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        site: "@kenyadesires",
        creator: "@kenyadesires",
        title: "Kenya Desires XXX - Best Free Porn Videos & Local Content",
        description: getGlobalOgDescription(),
        images: {
            url: "/opengraph-image.jpg",
            alt: "Kenya Desires XXX - Premium Free Porn Videos",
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
    keywords: getAllKeywords(),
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
                        FAVICON
                        Static /favicon.ico + PNGs (reliable + legacy browsers).
                        app/icon.tsx also provides a dynamic fallback link.
                        ============================================ */}
                    <link rel="icon" href="/favicon.ico" sizes="any" />
                    <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
                    <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />

                    {/* Apple Touch Icon - iOS devices */}
                    <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />

                    {/* Android Chrome - uses manifest.json */}
                    <link rel="manifest" href="/manifest.json" />

                    {/* ============================================
                        ADDITIONAL META TAGS - AI & Search
                        ============================================ */}
                    {/* Content distribution */}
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
                                "@type": "Organization",
                                name: "Kenya Desires XXX",
                                url: "https://xxx.kenyadesires.xyz",
                                logo: "https://xxx.kenyadesires.xyz/logo.png",
                                description:
                                    "Premium Kenyan free porn videos and local XXX content from Kenya, Tanzania, Uganda, South Africa, India, USA and Brazil.",
                                sameAs: [
                                    "https://xxx.kenyadesires.xyz",
                                ],
                                contactPoint: [
                                    {
                                        "@type": "ContactPoint",
                                        contactType: "customer service",
                                        email: "support@kenyadesires.xyz",
                                        availableLanguage: ["English", "Swahili"],
                                    },
                                ],
                                areaServed: [
                                    { "@type": "Country", name: "Kenya" },
                                    { "@type": "Country", name: "Tanzania" },
                                    { "@type": "Country", name: "Uganda" },
                                    { "@type": "Country", name: "South Africa" },
                                    { "@type": "Country", name: "India" },
                                    { "@type": "Country", name: "United States" },
                                    { "@type": "Country", name: "Brazil" },
                                ],
                            }),
                        }}

                    />
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify({
                                "@context": "https://schema.org",
                                "@type": "WebSite",
                                name: "Kenya Desires XXX",
                                url: "https://xxx.kenyadesires.xyz",
                                description:
                                    "Premium Kenyan free porn videos and local XXX content",
                                potentialAction: {
                                    "@type": "SearchAction",
                                    target: "https://xxx.kenyadesires.xyz/search?q={search_term_string}",
                                    "query-input": "required name=search_term_string",
                                },
                                isFamilyFriendly: true,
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
                                        "https://xxx.kenyadesires.xyz/opengraph-image.jpg",
                                    contentUrl: "https://xxx.kenyadesires.xyz",
                                    uploadDate: new Date().toISOString(),
                                    duration: "PT10M",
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

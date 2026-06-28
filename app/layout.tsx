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

export const metadata: Metadata = {
    title: {
        default: "Kenya Desires XXX - Best Kenyan Adult Videos & Local Content",
        template: "%s | Kenya Desires XXX",
    },
    description:
        "Watch the best Kenyan adult videos, local XXX content, and exclusive African porn. High-quality HD videos from Kenya and across Africa.",
    metadataBase: new URL("https://xxx.kenyadesires.com"),
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Kenya Desires XXX - Kenyan Adult Videos",
        description:
            "Watch exclusive Kenyan adult content, local XXX videos, and the best African porn in HD quality.",
        url: "https://xxx.kenyadesires.com",
        siteName: "Kenya Desires XXX",
        images: [
            {
                url: "/opengraph-image.jpg",
                width: 1200,
                height: 630,
                alt: "Kenya Desires XXX - Kenyan Adult Videos",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Kenya Desires XXX - Kenyan Adult Videos",
        description:
            "Watch exclusive Kenyan adult content, local XXX videos, and the best African porn.",
        images: ["/opengraph-image.jpg"],
        creator: "@kenyadesires",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    verification: {
        google: "google-site-verification-placeholder",
    },
    keywords: [
        "Kenyan porn",
        "Kenya adult videos",
        "African XXX",
        "local Kenyan content",
        "Kenya desires",
        "African porn videos",
        "Kenyan sex videos",
        "East African adult content",
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html lang="en" dir="ltr">
                <head>
                    {/* Preconnect for Mux CDN */}
                    <link rel="preconnect" href="https://image.mux.com" />
                    <link rel="dns-prefetch" href="https://image.mux.com" />

                    {/* Preconnect for other CDNs */}
                    <link rel="preconnect" href="https://cdn.sanity.io" />
                    <link rel="dns-prefetch" href="https://cdn.sanity.io" />

                    {/* Brand Favicon */}
                    <link rel="icon" href="/favicon.ico" sizes="any" />
                    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

                    {/* Additional meta tags for adult content */}
                    <meta name="rating" content="adult" />
                    <meta name="distribution" content="global" />
                    <meta name="robots" content="index, follow" />

                    {/* Geo targeting */}
                    <meta name="geo.region" content="KE" />
                    <meta name="geo.placename" content="Kenya" />
                    <meta name="geo.position" content="-1.286389;36.817223" />
                    <meta name="ICBM" content="-1.286389, 36.817223" />
                </head>
                <body
                    className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen h-screen flex-1 flex-row overflow-y-hidden`}
                >
                    <main id="page-top" className="flex-1 overflow-y-auto">
                        <div className="p-6 px-8 flex-1">
                            <Header />
                            <CategoryList className="mt-4 mb-2" />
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

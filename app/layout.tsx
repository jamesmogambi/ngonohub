import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SideBar from "../components/SidaBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryList from "@/components/CategoryList";
import TagList from "@/components/TagList";
import { ClerkProvider } from "@clerk/nextjs";
import { categories } from "@/fixtures/categories";
import { Toaster } from "@/components/ui/sonner";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/next";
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
        default: "Kenyan Tapes - New Kenyan Porn Videos and Best Local Content",
        template: "%s | Kenyan Tapes",
    },
    description:
        "Watch the latest Kenyan porn video, local content and best videos from Kenya. High-quality local adult content.",
    metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://kenyantapes.com"),
    alternates: {
        canonical: "./",
    },
    openGraph: {
        title: "Kenyan Tapes",
        description:
            "Watch the latest Kenyan porn video, local content and best videos from Kenya.",
        url: "./",
        siteName: "Kenyan Tapes",
        images: [
            {
                url: "/opengraph-image.jpg",
                width: 1200,
                height: 630,
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Kenyan Tapes",
        description:
            "Watch the latest Kenyan porn video, local content and best videos from Kenya.",
        images: ["/opengraph-image.jpg"],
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
                    <link rel="preconnect" href="https://image.mux.com" />
                </head>
                <body
                    className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen h-screen flex-1 flex-row overflow-y-hidden`}
                >
                    <main id="page-top" className="flex-1 overflow-y-auto">
                        <div className="p-6 px-8 flex-1">
                            <Header />
                            <CategoryList className="mt-4 mb-2" />
                            {/*<TagList className="mb-6"/>*/}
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
                    {/*<Analytics />*/}
                </body>
            </html>
        </ClerkProvider>
    );
}

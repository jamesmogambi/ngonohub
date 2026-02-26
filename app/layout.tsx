// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import SideBar from "../components/SidaBar";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";
// import CategoryList from "@/components/CategoryList";
// import { ClerkProvider } from "@clerk/nextjs";
// import { categories } from "@/fixtures/categories";
// import { Toaster } from "@/components/ui/sonner";
// import TagList from "@/components/TagList";
// import { Cat } from "lucide-react";
// import Head from "next/head";
// import { Analytics } from "@vercel/analytics/next";
// import ScrollToTop from "@/components/ScrollToTop";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Kenyan Free Porn Videos and Leaked HD Sex Movies Tube - NaiPorn.com",
//   description:
//     "Only on KenyaTapes.com you can enjoy thousands of free porn videos in highest quality ever. Free HD porn tubes in full length!",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <ClerkProvider>
//       <html lang="en">
//         <body
//           className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen h-screen flex-1  flex-row overflow-y-hidden `}
//         >
//           <main className="flex-1   overflow-y-auto">
//             <div className="p-6 px-8  flex-1 ">
//               <Header />
//               <CategoryList className="mt-4 mb-6" />
//               {/* <TagList className="mt-4 mb-6" /> */}
//               <div className="">
//                 <ScrollToTop />
//                 {children}
//               </div>
//               <Footer />
//             </div>
//           </main>

//           <SideBar className="order-first  overflow-y-auto" />
//           <Toaster
//             className="bg-purple-darker text-light"
//             position="top-right"
//             duration={10000}
//           />
//           <Analytics />
//         </body>
//       </html>
//     </ClerkProvider>
//   );
// }

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SideBar from "../components/SidaBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryList from "@/components/CategoryList";
import { ClerkProvider } from "@clerk/nextjs";
import { categories } from "@/fixtures/categories";
import { Toaster } from "@/components/ui/sonner";
import TagList from "@/components/TagList";
import { Cat } from "lucide-react";
import Head from "next/head";
import { Analytics } from "@vercel/analytics/next";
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
  // Your exact title and description (maintained as requested)
  title:
    "Kenyan Free Porn Videos and Leaked HD Sex Movies Tube - KenyaTapes.com",
  description:
    "Only on KenyaTapes.com you can enjoy thousands of free porn videos in highest quality ever. Free HD porn tubes in full length!",

  // Additional metadata for better SEO
  applicationName: "KenyaTapes",
  authors: [{ name: "KenyaTapes", url: "https://kenyantapes.com" }],
  generator: "Next.js",
  keywords: [
    "Kenyan porn",
    "KenyaTapes",
    "free porn videos",
    "Kenya sex videos",
    "African porn",
    "Kenya xxx",
    "Kenya adult videos",
    "leaked Kenyan videos",
    "HD porn Kenya",
    "local porn tube",
    "Kenya sex tapes",
    "Nairobi porn",
    "Mombasa sex",
    "Kenya entertainment",
    "free adult content Kenya",
    "Kenya video tube",
    "African adult videos",
    "leaked sex tapes",
    "leaked kenya sex tapes",
  ],

  // Verification for search engines
  verification: {
    google:
      "google-site-verification=0giDM_Ebt9JKfC3JZ5lMJfW08x6Qkp7UFRIO-pO5HWk", // Add your Google Search Console verification code
    // Add other verification codes as needed
  },

  // Canonical URL to avoid duplicate content
  metadataBase: new URL("https://kenyantapes.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-ke": "/", // English (Kenya) version
      sw: "/sw", // Swahili version (if you have it)
    },
  },

  // Open Graph for social sharing
  openGraph: {
    title:
      "Kenyan Free Porn Videos and Leaked HD Sex Movies Tube - KenyaTapes.com",
    description:
      "Only on KenyaTapes.com you can enjoy thousands of free porn videos in highest quality ever. Free HD porn tubes in full length!",
    url: "https://kenyantapes.com",
    siteName: "KenyaTapes",
    images: [
      {
        url: "https://kenyantapes.com/og-image.jpg", // Create and add an OG image
        width: 1200,
        height: 630,
        alt: "KenyaTapes - Free Kenyan Adult Videos",
      },
    ],
    locale: "en_KE", // English (Kenya) locale
    type: "website",
    // For adult content, you can specify
    // tags: ["adult", "porn", "kenya", "xxx"],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title:
      "Kenyan Free Porn Videos and Leaked HD Sex Movies Tube - KenyaTapes.com",
    description:
      "Only on KenyaTapes.com you can enjoy thousands of free porn videos in highest quality ever. Free HD porn tubes in full length!",
    images: ["https://kenyantapes.com/twitter-image.jpg"], // Create and add a Twitter card image
    site: "@kenyantapes", // Your Twitter handle if you have one
    creator: "@kenyantapes",
  },

  // Robots directives
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": 30, // Allow 30-second video previews
      "max-image-preview": "large", // Allow large image previews
      "max-snippet": -1, // No limit on snippet length
    },
  },

  // Icons and manifest
  // icons: {
  //   icon: [
  //     { url: "/favicon.ico" },
  //     { url: "/icon-16x16.png", sizes: "16x16", type: "image/png" },
  //     { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
  //     { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
  //     { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
  //   ],
  //   apple: [
  //     { url: "/apple-icon.png" },
  //     { url: "/apple-icon-152x152.png", sizes: "152x152" },
  //   ],
  //   shortcut: ["/shortcut-icon.png"],
  // },

  // Manifest for PWA
  manifest: "/manifest.json",

  // Theme color
  // themeColor: [
  //   { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  //   { media: "(prefers-color-scheme: dark)", color: "#000000" },
  // ],

  // App links (if you have mobile apps)
  appLinks: {
    // Add if you have iOS/Android apps
  },

  // Other metadata for adult content
  other: {
    rating: "adult",
    "content-type": "adult entertainment",
    distribution: "global",
    target: "Kenya",
    "revisit-after": "3 days",
    language: "English",
    "geo.region": "KE",
    "geo.placename": "Kenya",
    "geo.position": "-1.286389;36.817223", // Approximate center of Kenya (Nairobi)
    ICBM: "-1.286389, 36.817223",
  },

  // Category (for some search engines)
  classification: "Adult Entertainment",

  // Publisher information
  publisher: "KenyaTapes",

  // Creator
  creator: "KenyaTapes",

  // Format detection
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
    url: false,
  },

  // Apple web app
  appleWebApp: {
    capable: true,
    title: "KenyaTapes",
    statusBarStyle: "black-translucent",
    startupImage: ["/apple-splash-2048-2732.jpg"],
  },

  // Viewport (if not in CSS)
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },

  // Color scheme
  colorScheme: "dark light",

  // Bookmark
  bookmarks: "https://kenyantapes.com",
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
          {/* Add any custom head elements here if needed */}
          {/* You can also add JSON-LD structured data for the site */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "KenyaTapes",
                url: "https://kenyantapes.com",
                potentialAction: {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate:
                      "https://kenyantapes.com/search?q={search_term_string}",
                  },
                  "query-input": "required name=search_term_string",
                },
                description:
                  "Only on KenyaTapes.com you can enjoy thousands of free porn videos in highest quality ever. Free HD porn tubes in full length!",
                inLanguage: "en-KE",
                audience: {
                  "@type": "Audience",
                  audienceType: "Adults only (18+)",
                },
                isFamilyFriendly: "false",
                keywords: "Kenyan porn, free adult videos, Kenya sex tapes",
                sameAs: [
                  "https://twitter.com/kenyantapes",
                  "https://www.instagram.com/kenyantapes",
                  // Add your social media profiles
                ],
              }),
            }}
          />

          {/* Age verification meta tags */}
          <meta name="age-declaration" content="18+" />
          <meta name="rating" content="adult" />
          <meta name="adult-content" content="yes" />

          {/* Regional targeting */}
          <meta name="geo.region" content="KE" />
          <meta name="geo.placename" content="Kenya" />

          {/* Content Security Policy (optional but recommended) */}
          <meta
            httpEquiv="Content-Security-Policy"
            content="default-src 'self'; img-src 'self' https:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
          />
        </head>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen h-screen flex-1 flex-row overflow-y-hidden`}
        >
          <main className="flex-1 overflow-y-auto">
            <div className="p-6 px-8 flex-1">
              <Header />
              <CategoryList className="mt-4 mb-6" />
              {/* <TagList className="mt-4 mb-6" /> */}
              <div className="">
                <ScrollToTop />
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
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}

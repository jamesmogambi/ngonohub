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

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kenyan Free Porn Videos and Leaked HD Sex Movies Tube - NaiPorn.com",
  description:
    "Only on NaiPorn.com you can enjoy thousands of free porn videos in highest quality ever. Free HD porn tubes in full length!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <Head>
          {/* <!-- Google Site Verification --> */}
          <meta
            name="google-site-verification"
            content="googlec537491a65a77e7c.html"
          />
        </Head>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen h-screen flex-1  flex-row overflow-y-hidden `}
        >
          <main className="flex-1   overflow-y-auto">
            <div className="p-6 px-8  flex-1 ">
              <Header />
              <CategoryList className="mt-4 mb-6" />
              {/* <TagList className="mt-4 mb-6" /> */}
              <div className="">{children}</div>
              <Footer />
            </div>
          </main>

          <SideBar className="order-first  overflow-y-auto" />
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

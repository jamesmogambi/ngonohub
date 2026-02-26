// import React, { Suspense } from "react";
// import { fetchCategories, getAllCategories } from "@/actions/categories";
// import List from "./List";
// import { Metadata } from "next";

// const page = async () => {
//   const categories: any = await getAllCategories();
//   return (
//     <div>
//       <List categories={categories} />
//     </div>
//   );
// };

// export default page;

import React from "react";
import { getAllCategories } from "@/actions/categories";
import List from "./List";
import { Metadata } from "next";

type Props = {
  params: Promise<{}>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const categories: any = await getAllCategories();
  const categoryCount = categories?.length || 0;

  const baseMetadata: any = {
    title: `Porn Categories - Kenyan Adult Videos | KenyaTapes.com`,
    description: `Browse ${categoryCount}+ porn categories on KenyaTapes.com. Find the hottest Kenyan adult videos, local sex tapes, and African porn in HD quality. Updated daily with new content.`,

    openGraph: {
      title: `${categoryCount}+ Porn Categories - KenyaTapes.com`,
      description: `Browse ${categoryCount}+ free Kenyan adult video categories. Find exactly what you're looking for on KenyaTapes.com`,
      url: "https://kenyantapes.com/categories",
      siteName: "KenyaTapes",
      images: [
        {
          url: "https://kenyantapes.com/og-categories.jpg",
          width: 1200,
          height: 630,
          alt: "KenyaTapes Categories - Browse Adult Videos",
        },
      ],
      locale: "en_KE",
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: `${categoryCount}+ Porn Categories - KenyaTapes.com`,
      description: `Browse ${categoryCount}+ free Kenyan adult video categories`,
      images: ["https://kenyantapes.com/twitter-categories.jpg"],
    },

    keywords: [
      "porn categories",
      "Kenya porn categories",
      "adult video categories",
      "KenyaTapes categories",
      "African porn categories",
      "local sex videos",
      "Kenya xxx categories",
      "free porn by category",
      "HD porn categories",
      "Kenya sex tapes by category",
      `top ${categoryCount} categories`,
      "popular porn categories Kenya",
    ],

    robots: {
      index: true,
      follow: true,
      "max-video-preview": 30,
      "max-image-preview": "large",
    },

    alternates: {
      canonical: "https://kenyantapes.com/categories",
    },

    other: {
      "category-count": categoryCount.toString(),
      "total-categories": categoryCount.toString(),
      "content-updated": new Date().toISOString().split("T")[0],
      "page-type": "category-directory",
      "content-language": "en-KE",
    },
  };

  return baseMetadata;
}

const page = async () => {
  const categories: any = await getAllCategories();

  // Generate category list for structured data
  const categoryList =
    categories?.map((category: any, index: number) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CollectionPage",
        name: category.name,
        description:
          category.description || `Watch free ${category.name} porn videos`,
        url: `https://kenyantapes.com/category/${category.slug || category.id}`,
        numberOfItems: category.videoCount || 0,
      },
    })) || [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["ItemList", "CollectionPage"],
    name: "KenyaTapes Video Categories",
    description: `Browse ${categories?.length || 0} porn categories on KenyaTapes.com`,
    url: "https://kenyantapes.com/categories",
    numberOfItems: categories?.length || 0,
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: categoryList,
    inLanguage: "en-KE",
    isFamilyFriendly: "false",
    keywords: "porn categories, kenya adult videos, african porn",
    audience: {
      "@type": "Audience",
      audienceType: "Adults only (18+)",
    },
    provider: {
      "@type": "Organization",
      name: "KenyaTapes",
      url: "https://kenyantapes.com",
    },
    dateModified: new Date().toISOString(),
  };

  // Create breadcrumb structured data
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://kenyantapes.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Categories",
        item: "https://kenyantapes.com/categories",
      },
    ],
  };

  return (
    <div>
      {/* Main structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* Category navigation hints for search engines */}
      <nav aria-label="Category Directory" className="sr-only">
        <h1>Porn Categories on KenyaTapes.com</h1>
        <p>Browse {categories?.length || 0} adult video categories</p>
      </nav>

      <List categories={categories} />
    </div>
  );
};

export default page;

import { getVideosByCategory } from "@/server-actions/video.action";
import VideoList from "@/app/(videos)/videos/VideoList";
import Paginator from "@/components/Paginator";
import { formatSlugToTitle } from "@/lib/utils";
import React from "react";
import EmptyList from "@/components/EmptyList";
import { Metadata } from "next";

type Props = {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const title = formatSlugToTitle(slug);
    return {
        title: `${title} Porn Videos`,
        description: `Watch the best ${title} porn videos from Kenya. High-quality local adult content on KenyaTapes.com. New videos added daily.`,
        openGraph: {
            title: `${title} Porn Videos`,
            description: `Watch the best ${title} porn videos from Kenya.`,
        },
    };
}

const page = async ({ params, searchParams }: Props) => {
    const { slug } = await params;
    const query = await searchParams;

    // get videos by vcategory and respective parameters
    const category = formatSlugToTitle(slug);
    console.log("category", category);

    const sortBy = (query.sortBy as any) || "createdAt";
    const pageNumber = Number(query.page) || 1;
    const pageSize = Number(query.pageSize) || 50;

    const res = await getVideosByCategory({
        category,
        sortBy,
        page: pageNumber,
        pageSize,
    });

    console.log("videos-by-category", res);

    if (!res || !res.data || res.data.length === 0) {
        return <EmptyList title={"No videos found for this category"} />;
    }

    return (
        <div className="min-h-screen">
            {/* <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                {category} Porn Videos
            </h1>
            <p className="text-muted-foreground mb-8">
                Watch the best {category} porn videos from Kenya.
            </p> */}
            <VideoList videos={res.data} />
            <Paginator totalPages={res.totalPages} />
        </div>
    );
};

export default page;

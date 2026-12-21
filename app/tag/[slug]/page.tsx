import VideoList from "@/app/(videos)/videos/VideoList";
import Paginator from "@/components/Paginator";
import { cn, formatSlugToTitle } from "@/lib/utils";
import React from "react";
import { Metadata } from "next";

// fetch all videos belonging to a given tag

type Props = {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{
        sortBy: string;
        page?: number;
        duration?: string;
    }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const title = formatSlugToTitle(slug);
    return {
        title: `${title} Tags`,
        description: `Watch the best ${title} tagged porn videos from Kenya. High-quality local adult content on KenyaTapes.com`,
        openGraph: {
            title: `${title} Tags`,
            description: `Watch the best ${title} tagged porn videos from Kenya.`,
        },
    };
}

const page = async ({ params, searchParams }: Props) => {
    const query = await searchParams;
    const sortBy = query?.sortBy || "latest-updates";
    const page = Number(query?.page) || 1;
    const duration = query?.duration;

    const { slug } = await params;
    // Format the slug to have hyphens and lowercase
    const tag = slug.replace(/\s+/g, "-").toLowerCase();

    const res = { videos: [], totalPages: 0 }; // await searchVideosByTag({ sortBy, page, tag, duration });

    return (
        <>
            <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                {tag} Tags
            </h1>
            <p className="text-muted-foreground mb-8">
                Watch the best {tag} tagged porn videos from Kenya.
            </p>
            <VideoList videos={res.videos} />
            <Paginator
                className={cn(res.totalPages < 2 && "hidden", res.videos.length === 0 && "hidden")}
                totalPages={res.totalPages}
            />
        </>
    );
};

export default page;

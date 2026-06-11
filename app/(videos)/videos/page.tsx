import React from "react";
import VideoList from "./VideoList";
import { video } from "@/fixtures/video";
import { getVideos } from "@/server-actions/video.action";
import Paginator from "@/components/Paginator";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "All Kenyan Porn Videos - Latest Kenyan Tapes and Local Content",
    description:
        "Browse our collection of the best Kenyan porn videos, home-made tapes, and local Kenyan adult content.",
};

const page = async ({
    params,
    searchParams,
}: {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
    const { slug } = await params;
    const query = await searchParams;

    const sortBy = (query.sortBy as any) || "createdAt";
    const page = Number(query.page) || 1;
    const pageSize = Number(query.pageSize || 50);

    const res = await getVideos({ sortBy, page, pageSize });

    // console.log(res);

    if (!res || !res.data || res.data.length === 0) {
        return <div className="text-center mt-10">No videos found</div>;
    }
    return (
        <div className="min-h-screen">
            <VideoList videos={res.data} />
            <Paginator totalPages={res.totalPages} />
        </div>
    );
};

export default page;

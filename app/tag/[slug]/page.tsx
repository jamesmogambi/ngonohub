// import { searchVideosByTag } from "@/actions/video";
import VideoList from "@/app/(videos)/videos/VideoList";
import Paginator from "@/components/Paginator";
import {cn} from "@/lib/utils";
import React from "react";

// fetch all videos belonging to a given tag

interface Prop {
    params: { slug: string };
    searchParams: {
        sortBy: string;
        page?: number;
        duration?: string;
    };
}

const page = async ({params, searchParams}: any) => {
    const sortBy = searchParams?.sortBy || "latest-updates";
    const page = Number(searchParams?.page) || 1;
    const duration = searchParams?.duration;

    // Format the slug to have hyphens and lowercase
    const tag = await params?.slug.replace(/\s+/g, "-").toLowerCase();

    const res = {videos: [], totalPages: 0}; // await searchVideosByTag({ sortBy, page, tag, duration });

    return (
        <>
            <VideoList videos={res.videos}/>

            <Paginator
                className={cn(
                    res.totalPages < 2 && "hidden",
                    res.videos.length === 0 && "hidden"
                )}
                totalPages={res.totalPages}
            />
        </>
    );
};

export default page;

import React from "react";
import VideoList from "../(videos)/videos/VideoList";
import {Video} from "@/types/video"


const page = async ({
                        // params,
                        searchParams,
                    }: {
    // params: Promise<{ slug: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
    const query = await searchParams;
    const page = Number(query.page) || 1;

    const history: Video[] = []
    return (
        <div className="min-h-screen">
            <h1>Watch History</h1>
            <VideoList videos={history}/>
        </div>
    );
};

export default page;

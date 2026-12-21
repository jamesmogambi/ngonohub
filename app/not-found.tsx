import { getVideos } from "@/server-actions/video.action";
import React from "react";
import VideoList from "./(videos)/videos/VideoList";
import { ArrowRight, SquareTerminal } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const NotFound = async () => {
    const res = await getVideos({ pageSize: 20 });
    return (
        <div className="min-h-screen">
            <div className="py-12 flex flex-col justify-center items-center">
                <div className="flex mb-10 items-center gap-3">
                    <SquareTerminal className="size-16 text-primary" />

                    <div className="space-y-2 my-7">
                        <h1 className="text-nowrap">Content Not Found!</h1>
                        <Link href="/" className="flex gap-2 items-center">
                            <span className="text-primary  text-sm">Go To Main Page</span>
                            <ArrowRight className="text-primary size-5 " />
                        </Link>
                    </div>
                </div>

                <VideoList videos={res.data} />
            </div>
        </div>
    );
};

export default NotFound;

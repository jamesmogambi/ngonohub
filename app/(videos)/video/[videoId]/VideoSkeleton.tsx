import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const VideoSkeleton = () => {
    return (
        <div>
            <div className="space-y-5 w-full ">
                <Skeleton className="h-[500px] rounded-none w-full lg:[w-70%] bg-purple-darker"></Skeleton>

                <Skeleton className="h-[60px] border-0 pb-8 mb-8 rounded-none w-full lg:w-[70%] bg-purple-darker"></Skeleton>
            </div>
        </div>
    );
};

export default VideoSkeleton;

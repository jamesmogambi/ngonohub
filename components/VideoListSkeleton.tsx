import React from "react";
import { Skeleton } from "./ui/skeleton";

const VideoListSkeleton = () => {
    return (
        <div className="grid grid-cols-1 gap-y-2 py-8  sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 w-full">
            {Array.from({ length: 40 }).map((_, index) => (
                <div key={index} className="w-full space-y-1">
                    <Skeleton className="h-[125px] rounded-none w-full bg-purple-darker"></Skeleton>
                    <Skeleton className="p-2 mt-3 rounded-none bg-purple-darker w-full"></Skeleton>

                    <div className="flex mb-2   gap-3">
                        <Skeleton className="bg-purple-darker p-2 rounded-none w-12"></Skeleton>
                        <Skeleton className="bg-purple-darker p-2 rounded-none w-6"></Skeleton>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default VideoListSkeleton;

import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const VideoSkeleton = () => {
  return (
    <div>
      <div className="space-y-5 w-full ">
        <Skeleton className="h-[700px] rounded-none w-full bg-purple-darker"></Skeleton>

        <Skeleton className="h-[20px] border-0 rounded-none w-full bg-purple-darker"></Skeleton>
      </div>
    </div>
  );
};

export default VideoSkeleton;

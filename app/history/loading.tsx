import VideoListSkeleton from "@/components/VideoListSkeleton";
import React from "react";

const loading = () => {
    return (
        <div>
            <VideoListSkeleton />
        </div>
    );
};

export default loading;

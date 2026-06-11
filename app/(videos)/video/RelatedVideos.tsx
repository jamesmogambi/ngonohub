"use client";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import VideoThumbnail from "../videos/VideoThumbnail";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface Prop {
    className?: string;
    title?: string;
    videos: any[];
}

const RelatedVideos = ({ className, title = "Related Porn Videos", videos }: Prop) => {
    const [visibleCount, setVisibleCount] = useState(5 * 5); // Initially show 5 rows (5 videos per row)
    const maxItems = 60; // Maximum items to display before changing button text

    const handleShowMore = () => {
        if (visibleCount < maxItems) {
            setVisibleCount((prev) => prev + 5 * 5); // Load 5 more rows
        }
    };

    const isMaxReached = visibleCount >= maxItems;

    return (
        <div className={cn(className)}>
            <h2 className="text-[18px] mb-3">{title}</h2>
            <div className="grid grid-cols-2 py-8 pt-0 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 w-full">
                {videos.slice(0, visibleCount).map((video, index) => (
                    <VideoThumbnail key={video._id || index} video={video} />
                ))}
            </div>
            {videos.length > visibleCount && (
                <Button
                    onClick={handleShowMore}
                    className="w-full mt-3 py-5.5 rounded-none cursor-pointer items-center bg-primary hover:shadow-lg text-white flex justify-center gap-2"
                >
                    <span className="font-normal">
                        {isMaxReached
                            ? "View All Related Porn Videos"
                            : "Show More Related Porn Videos"}
                    </span>
                    {!isMaxReached && <ChevronDown />}
                </Button>
            )}
        </div>
    );
};

export default RelatedVideos;

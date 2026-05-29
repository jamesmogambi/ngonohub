import VideoThumbnail from "@/app/(videos)/videos/VideoThumbnail";
import {ArrowRight} from "lucide-react";
import React from "react";
import Paginator from "./Paginator";
import {Tooltip, TooltipProvider, TooltipTrigger} from "./ui/tooltip";
import Link from "next/link";
import {TooltipContent} from "@radix-ui/react-tooltip";
import {cn} from "@/lib/utils";
import {Video} from "@/types/video";

interface Prop {
    className?: String;
    videos: Video[];
    title?: string;
    pagination?: boolean;
    path?: string;
}

const VideoListDefault = ({
                              videos,
                              className,
                              title = "Porn Videos",
                              pagination,
                              path = "/",
                          }: Prop) => {
    return (
        <div className={cn("", className)}>
            <div className="inline-flex items-center gap-3">
                <span className="text-[20px]">{title}</span>

                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger
                            className={cn(
                                "   justify-center   cursor-pointer  flex items-center  ",
                            )}
                            asChild
                        >
                            <Link href={path}>
                                <ArrowRight className="text-primary h-5 w-5"/>
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent className={'bg-primary p-2 rounded-md'}>
                            <p className={'text-sm '}>Load More</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>

            <div
                className="grid grid-cols-1 py-8  sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 w-full">
                {videos.map((video, o) => (
                    <VideoThumbnail key={o} video={video}/>
                ))}
            </div>
        </div>
    );
};

export default VideoListDefault;

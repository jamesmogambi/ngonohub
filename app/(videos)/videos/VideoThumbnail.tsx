"use client";
import {
    capitalizeFirstLetter,
    cn,
    convertToHyphenated,
    formatMetaDataTitle,
    formatSlugToTitle,
    formatViewCount,
    getLikePercentage,
} from "@/lib/utils";
import Image from "next/image";
import React, { useState } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Clock, Eye, ThumbsUp } from "lucide-react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { addWatchLater } from "@/server-actions/user.action";
import { toast } from "sonner";
import SuccessToast from "@/components/Toasts/SuccessToast";
import ErrorToast from "@/components/Toasts/ErrorToast";
import { Video } from "@/types/video";

interface VideoThumbnailProps {
    video: Video;
    className?: string;
    priority?: boolean; // Only first few images should be priority
    index?: number; // For determining loading strategy
}

const VideoThumbnail: React.FC<VideoThumbnailProps> = ({ video, className }) => {
    const { duration, title, views, likes, dislikes, muxPlaybackId, videoId, id } = video;

    const { user, isLoaded, isSignedIn } = useUser(); // Retrieve Clerk user
    const slugName = convertToHyphenated(title);

    const [isHovered, setIsHovered] = useState(false); // 👈 hover state

    const addVideo = async (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation
        try {
            if (user) {
                const res = await addWatchLater({ userId: user.id, videoId: videoId });
                if (res.success) {
                    toast.custom(() => <SuccessToast message={`${title} ${res.message}`} />);
                } else {
                    toast.custom(() => <ErrorToast message={res.error || "Error adding video!"} />);
                }
            } else {
                toast.custom(() => <ErrorToast message="Please log in to save video!" />);
            }
        } catch (error: any) {
            toast.custom(() => <ErrorToast message={error?.message || "Error adding video!"} />);
        }
    };

    return (
        <Link
            href={`/video/${videoId}/${formatMetaDataTitle(slugName)}/`}
            scroll={true}
            className={cn(
                "cursor-pointer group w-full pb-5 relative overflow-hidden transition",
                className,
            )}
        >
            <div
                className="w-full bg-[#1f1539] relative  h-35 lg:[h-[130px]"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <Image
                    src={`https://image.mux.com/${muxPlaybackId}/thumbnail.jpg?`}
                    // src={thumbnail}
                    fill
                    priority
                    quality={90}
                    alt={`${title} Thumbnail`}
                    className="absolute text-base  text-primary bg-purple-darker w-full h-full object-cover"
                />

                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger
                            onClick={addVideo}
                            className="absolute cursor-pointer hidden h-6 w-6 group-hover:inline-flex justify-center items-center bg-purple-dark top-3 right-5"
                        >
                            <Clock className="text-primary h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent className={"bg-primary text-white"}>
                            <span className={""}>Watch Later</span>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>

                {/* Duration Badge - Optimized */}
                <div className="group-hover:hidden absolute px-2 py-0.5 bg-black/80 backdrop-blur-sm text-white text-[13px] font-medium rounded right-2 bottom-2">
                    {duration}
                </div>
            </div>

            {/* Bottom section - Optimized with text overflow handling */}
            <div>
                <h3
                    className="mt-2 text-white text-[16px] line-clamp-2 leading-tight"
                    title={title} // Native tooltip for overflow
                >
                    {formatSlugToTitle(title)}
                </h3>

                <div className="flex mt-1.5 text-[12px] text-[#a5a1ad] gap-4">
                    <div className="flex gap-1.5 items-center">
                        <ThumbsUp className="h-3.5 w-3.5" />
                        <span>{getLikePercentage(likes, dislikes)}%</span>
                    </div>
                    <div className="flex gap-1.5 items-center">
                        <Eye className="h-3.5 w-3.5" />
                        <span className="uppercase">{formatViewCount(views)}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default React.memo(VideoThumbnail);

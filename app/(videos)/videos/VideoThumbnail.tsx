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
import React, { useState, useMemo, useCallback } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Clock, Eye, ThumbsUp, Calendar, Sparkles, User } from "lucide-react";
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
    priority?: boolean;
    index?: number;
}

// Helper: Check if video is new (uploaded within 7 days)
const isNewVideo = (createdAt: string | Date): boolean => {
    if (!createdAt) return false;
    const uploadDate = new Date(createdAt);
    if (isNaN(uploadDate.getTime())) return false;
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - uploadDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
};

// Helper: Format date
const formatDate = (date: string | Date): string => {
    if (!date) return "";
    const d = new Date(date);
    if (isNaN(d.getTime())) return "";
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - d.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
};

const VideoThumbnail: React.FC<VideoThumbnailProps> = ({
    video,
    className,
    priority = false,
    index = 0,
}) => {
    const { duration, title, views, likes, dislikes, muxPlaybackId, videoId, createdAt } = video;

    const { user } = useUser();
    const slugName = convertToHyphenated(title);
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    // Memoize thumbnail URLs to prevent recalculation on re-renders
    const thumbnailUrl = useMemo(() => {
        if (!muxPlaybackId) return "/placeholder.jpg";
        return `https://image.mux.com/${muxPlaybackId}/thumbnail.jpg?width=640&height=360&fit_mode=smartcrop`;
    }, [muxPlaybackId]);

    const blurDataURL = useMemo(() => {
        if (!muxPlaybackId) return undefined;
        return `https://image.mux.com/${muxPlaybackId}/thumbnail.jpg?width=30&height=17&fit_mode=smartcrop`;
    }, [muxPlaybackId]);

    const shouldLazyLoad = !priority && index > 3;

    // Memoize event handlers
    const handleMouseEnter = useCallback(() => setIsHovered(true), []);
    const handleMouseLeave = useCallback(() => setIsHovered(false), []);
    const handleImageLoad = useCallback(() => setImageLoaded(true), []);
    const handleImageError = useCallback(() => setImageError(true), []);

    const addVideo = useCallback(
        async (e: React.MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();

            try {
                if (!user) {
                    toast.custom(() => <ErrorToast message="Please log in to save video!" />);
                    return;
                }

                const res = await addWatchLater({ userId: user.id, videoId: videoId });
                if (res.success) {
                    toast.custom(() => <SuccessToast message={`${title} ${res.message}`} />);
                } else {
                    toast.custom(() => <ErrorToast message={res.error || "Error adding video!"} />);
                }
            } catch (error: any) {
                toast.custom(() => (
                    <ErrorToast message={error?.message || "Error adding video!"} />
                ));
            }
        },
        [user, videoId, title],
    );

    const videoUrl = useMemo(
        () => `/video/${videoId}/${formatMetaDataTitle(slugName)}/`,
        [videoId, slugName],
    );

    // Check if video is new
    const isNew = useMemo(() => {
        if (!createdAt) return false;
        return isNewVideo(createdAt);
    }, [createdAt]);

    // Determine what to display based on views
    const hasViews = views && views > 0;

    return (
        <Link
            href={videoUrl}
            scroll={true}
            prefetch={priority}
            className={cn(
                "cursor-pointer group w-full pb-5 relative overflow-hidden transition-transform duration-200 hover:scale-[1.02]",
                className,
            )}
        >
            {/* Thumbnail Container */}
            <div
                className="relative aspect-video w-full bg-[#1f1539] overflow-hidden rounded-lg"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                {/* Blur placeholder */}
                {!imageError && blurDataURL && (
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
                        style={{
                            backgroundImage: `url(${blurDataURL})`,
                            backgroundSize: "cover",
                            opacity: imageLoaded ? 0 : 1,
                            filter: "blur(20px)",
                            transform: "scale(1.1)",
                        }}
                        aria-hidden="true"
                    />
                )}
                {/* Error State */}
                {imageError && (
                    <div className="absolute inset-0 flex items-center justify-center bg-purple-darker">
                        <div className="text-center text-gray-400">
                            <Eye className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <span className="text-sm">Thumbnail unavailable</span>
                        </div>
                    </div>
                )}
                {/* Main Image */}
                {!imageError && (
                    <Image
                        src={thumbnailUrl}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                        quality={75}
                        priority={priority}
                        loading={shouldLazyLoad ? "lazy" : undefined}
                        placeholder="blur"
                        blurDataURL={blurDataURL}
                        alt={`${formatSlugToTitle(title)} video thumbnail`}
                        fetchPriority={priority ? "high" : "auto"}
                        decoding={priority ? "sync" : "async"}
                        onLoad={handleImageLoad}
                        onError={handleImageError}
                        className={cn(
                            "object-cover transition-opacity duration-500",
                            imageLoaded ? "opacity-100" : "opacity-0",
                        )}
                        style={{ backgroundColor: "#1f1539" }}
                    />
                )}
                {/* Watch Later Button */}
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger
                            onClick={addVideo}
                            className="absolute cursor-pointer hidden h-8 w-8 group-hover:inline-flex justify-center items-center bg-purple-dark/90 backdrop-blur-sm rounded-full top-3 right-5 hover:bg-purple-dark hover:scale-110 transition-all z-10"
                            aria-label="Add to Watch Later"
                        >
                            <Clock className="text-primary h-4 w-4" />
                        </TooltipTrigger>
                        <TooltipContent side="top" sideOffset={3}>
                            <span>Watch Later</span>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
                {/* Watch Later Button */}s{/* Duration Badge */}
                {duration && (
                    <div className="group-hover:hidden absolute px-2 py-0.5 bg-black/80 backdrop-blur-sm text-white text-[13px] font-medium rounded-md right-2 bottom-2 transition-opacity">
                        {duration}
                    </div>
                )}
                {/* Hover Overlay */}
                <div
                    className={cn(
                        "absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300",
                        "pointer-events-none",
                    )}
                />
            </div>

            {/* Video Info Section */}
            <div className="mt-2 px-0.5">
                <h3
                    className="text-white mr-2 text-[16px] line-clamp-1 text-clip overflow-hidden whitespace-nowrap leading-tight hover:text-primary/80 transition-colors"
                    title={formatSlugToTitle(title)}
                >
                    {formatSlugToTitle(title)}
                </h3>

                {/* NEW: Better metrics for new site */}
                <div className="flex mt-1.5 text-[12px] text-[#a5a1ad] gap-4 overflow-hidden">
                    {/* Option A: Show "NEW" badge for fresh content */}
                    {isNew && (
                        <div className="flex gap-1.5 items-center text-green-400 font-semibold">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>NEW</span>
                        </div>
                    )}

                    {/* Option B: Show upload date (always) */}
                    {createdAt && (
                        <div className="flex gap-1.5 items-center whitespace-nowrap">
                            <Calendar className="h-3.5 w-3.5 shrink-0" />
                            <span>{formatDate(createdAt)}</span>
                        </div>
                    )}

                    {/* Option C: Show views only if > 0, otherwise show "Just added" */}
                    {/* {hasViews ? (
                        <div className="flex gap-1.5 items-center">
                            <Eye className="h-3.5 w-3.5" />
                            <span className="uppercase tracking-wider">
                                {formatViewCount(views)}
                            </span>
                        </div>
                    ) : (
                        <div className="flex gap-1.5 items-center text-primary/60">
                            <span className="text-[10px] uppercase tracking-wider">Just added</span>
                        </div>
                    )} */}

                    {/* Option D: Show like percentage only if there are likes */}
                    {/* {likes > 0 && dislikes > 0 && (
                        <div className="flex gap-1.5 items-center">
                            <ThumbsUp className="h-3.5 w-3.5" />
                            <span>{getLikePercentage(likes, dislikes)}%</span>
                        </div>
                    )} */}

                    {/* Optional: Show duration */}
                    {duration && (
                        <div className="flex gap-1.5 items-center whitespace-nowrap">
                            <Clock className="h-3.5 w-3.5 shrink-0" />
                            <span>{duration}</span>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default React.memo(VideoThumbnail, (prevProps, nextProps) => {
    return (
        prevProps.video.videoId === nextProps.video.videoId &&
        prevProps.video.views === nextProps.video.views &&
        prevProps.video.likes === nextProps.video.likes &&
        prevProps.video.dislikes === nextProps.video.dislikes &&
        prevProps.priority === nextProps.priority &&
        prevProps.className === nextProps.className
    );
});

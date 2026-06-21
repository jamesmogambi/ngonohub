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
import React, { useState, useMemo } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Clock, Eye, ThumbsUp } from "lucide-react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
// import { addWatchLater } from "@/actions/user";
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

const VideoThumbnail: React.FC<VideoThumbnailProps> = ({
  video,
  className,
  priority = false,
  index = 0,
}) => {
  const {
    duration,
    title,
    views,
    likes,
    dislikes,
    muxPlaybackId,
    videoId,
    id,
  } = video;

  const { user, isLoaded, isSignedIn } = useUser();
  const slugName = convertToHyphenated(title);
  const [isHovered, setIsHovered] = useState(false);

  // Memoize thumbnail URL construction
  const thumbnailUrl = useMemo(() => {
    if (!muxPlaybackId) return "/placeholder.jpg"; // Add a placeholder image
    // Request optimal size based on display dimensions
    // width=640 matches the rendered size, reducing download size
    return `https://image.mux.com/${muxPlaybackId}/thumbnail.jpg?width=640&height=360&fit_mode=smartcrop&time=5`;
  }, [muxPlaybackId]);

  // Generate blur placeholder for Mux images
  const blurDataURL = useMemo(() => {
    if (!muxPlaybackId) return undefined;
    // Mux supports tiny thumbnails for blur placeholders
    return `https://image.mux.com/${muxPlaybackId}/thumbnail.jpg?width=30&height=17&time=5`;
  }, [muxPlaybackId]);

  // Determine if this image should be lazy loaded
  const shouldLazyLoad = !priority && index > 3; // First 4 images load eagerly

  return (
    <Link
      href={`/video/${videoId}/${formatMetaDataTitle(slugName)}/`}
      scroll={true}
      className={cn(
        "cursor-pointer group w-full pb-5 relative overflow-hidden transition",
        className,
      )}
      prefetch={priority} // Only prefetch priority links
    >
      <div
        className="w-full bg-[#1f1539] relative aspect-video lg:aspect-video"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          src={thumbnailUrl}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          quality={75} // Reduced from 90 - barely noticeable difference
          priority={priority}
          loading={shouldLazyLoad ? "lazy" : undefined}
          placeholder="blur"
          blurDataURL={blurDataURL}
          alt={title || "Video thumbnail"}
          className="absolute text-base text-primary bg-purple-darker w-full h-full object-cover"
          // Add fetch priority hint for LCP images
          fetchPriority={priority ? "high" : "auto"}
          // Prevent layout shift
          onLoad={(e) => {
            const img = e.target as HTMLImageElement;
            img.style.opacity = "1";
          }}
        />

        {/* Watch Later Button - Optimized */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger
              className="absolute cursor-pointer hidden h-8 w-8 group-hover:inline-flex justify-center items-center bg-purple-dark/90 backdrop-blur-sm rounded-full top-3 right-5 transition-all hover:bg-purple-dark"
              aria-label="Watch Later"
            >
              <Clock className="text-primary h-4 w-4" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Watch Later</p>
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

"use client";
import {
    capitalizeFirstLetter,
    cn,
    convertToHyphenated,
    formatLargeNumber,
    formatMetaDataTitle,
    formatSlugToTitle,
    timeAgo,
} from "@/lib/utils";
import { CirclePlus, Dot, Flag, MessageCircle, ThumbsDown, ThumbsUp } from "lucide-react";
import Link from "next/link";
import React, { useState, useCallback, useMemo, Suspense } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "sonner";
import SuccessToast from "@/components/Toasts/SuccessToast";
import ErrorToast from "@/components/Toasts/ErrorToast";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Video } from "@/types/video";

// Lazy load heavy components
import dynamic from "next/dynamic";

const CustomVideoPlayer = dynamic(() => import("./CustomVideoPlayer"), {
    loading: () => (
        <div className="w-full aspect-video bg-purple-darker animate-pulse rounded-lg" />
    ),
    ssr: false,
});

// Import dialog components directly (they're lightweight enough)
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger, // ✅ Added DialogTrigger import
} from "@/components/ui/dialog";

import { addToFavorites, addWatchLater, handleLikeOrDislike } from "@/server-actions/user.action";
import {
    Playlist,
    addVideoToPlaylist,
    getPlaylistsByUserId,
} from "@/server-actions/playlist.action";
import { HoverCard } from "radix-ui";

interface Prop {
    className?: string;
    numOfComments?: number;
    children?: React.ReactNode;
    video: Video;
}

// Memoized stat button component
const StatButton = React.memo(
    ({
        onClick,
        icon: Icon,
        label,
        count,
        tooltip,
        loading,
        asChild,
        href,
    }: {
        onClick?: (e: React.MouseEvent) => void;
        icon: React.ElementType;
        label?: string;
        count?: string;
        tooltip: string;
        loading?: boolean;
        asChild?: boolean;
        href?: string;
    }) => {
        const content = (
            <div
                onClick={onClick}
                className={cn(
                    "p-3 bg-purple-dark cursor-pointer flex items-center gap-3 hover:bg-primary hover:text-white text-light transition-colors duration-200",
                    loading && "opacity-50 cursor-not-allowed",
                    tooltip === "Like" && "hover:bg-green-600 hover:text-white",
                )}
            >
                <Icon className="h-5 w-5 shrink-0" />
                {count !== undefined && <p className="text-[14px]">{count}</p>}
                {label && <p className="text-[14px]">{label}</p>}
            </div>
        );

        if (href) {
            return (
                <Link href={href} prefetch={false}>
                    {content}
                </Link>
            );
        }

        return (
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild={asChild}>{content}</TooltipTrigger>
                    <TooltipContent>
                        <p>{tooltip}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        );
    },
);

StatButton.displayName = "StatButton";

const VideoPlayer = ({ className, children, video }: Prop) => {
    const { id, views, tags, categories, likes, dislikes, title, createdAt } = video;

    const { userId } = useAuth();
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [playlists, setPlaylists] = useState<Playlist[]>([]);
    const router = useRouter();

    // Memoize formatted values
    const formattedViews = useMemo(() => formatLargeNumber(views), [views]);
    const formattedLikes = useMemo(() => formatLargeNumber(likes), [likes]);
    const formattedDislikes = useMemo(() => formatLargeNumber(dislikes), [dislikes]);
    const formattedTimeAgo = useMemo(() => timeAgo(createdAt.toString()), [createdAt]);
    const metaTitle = useMemo(() => formatMetaDataTitle(title), [title]);

    // Fetch playlists only when dialog opens
    const fetchPlaylists = useCallback(async () => {
        if (!userId || playlists.length > 0) return;

        const res = await getPlaylistsByUserId(userId);
        if (res.success) {
            setPlaylists(res.playlists ?? []);
        }
    }, [userId, playlists.length]);

    // Generic action handler
    const handleAction = useCallback(
        async (action: () => Promise<any>, successMessage: string, errorMessage: string) => {
            if (!userId) {
                toast.custom(() => <ErrorToast message="Please log in to perform this action!" />);
                return;
            }

            setLoading(true);
            try {
                await action();
                toast.custom(() => <SuccessToast message={successMessage} />);
                router.refresh();
            } catch (error: any) {
                console.error(errorMessage, error);
                toast.custom(() => <ErrorToast message={error.message || "Error"} />);
            } finally {
                setLoading(false);
                setOpen(false);
            }
        },
        [userId, router],
    );

    const handleLike = useCallback(() => {
        handleAction(
            () =>
                handleLikeOrDislike({
                    videoId: video.videoId || "",
                    userId: userId!,
                    action: "like",
                }),
            "Video liked successfully!",
            "Error liking video",
        );
    }, [handleAction, video.videoId, userId]);

    const handleDislike = useCallback(() => {
        handleAction(
            () =>
                handleLikeOrDislike({
                    videoId: video.videoId || "",
                    userId: userId!,
                    action: "dislike",
                }),
            "Video disliked successfully!",
            "Error disliking video",
        );
    }, [handleAction, video.videoId, userId]);

    const handleWatchLater = useCallback(() => {
        handleAction(
            async () => {
                await addWatchLater({ videoId: id || "", userId: userId! });
            },
            `Video added to Watch Later`,
            "Error saving video",
        );
    }, [handleAction, id, userId]);

    const handleFavouriteVideo = useCallback(() => {
        handleAction(
            async () => {
                await addToFavorites({ userId: userId!, videoId: id || "" });
            },
            `Video added to Favorites`,
            "Error favoriting video",
        );
    }, [handleAction, userId, id]);

    const handleAddVideoToPlaylist = useCallback(
        async (playlistId: string) => {
            if (!userId) {
                toast.custom(() => <ErrorToast message="Please log in to perform this action!" />);
                return;
            }

            setLoading(true);
            try {
                const response = await addVideoToPlaylist({ playlistId, videoId: id || "" });
                if (response.success) {
                    toast.custom(() => <SuccessToast message={response.message} />);
                } else {
                    toast.custom(() => <ErrorToast message={response.message || response.error} />);
                }
                router.refresh();
            } catch (error: any) {
                toast.custom(() => <ErrorToast message={error.message || "Error"} />);
            } finally {
                setLoading(false);
                setOpen(false);
            }
        },
        [userId, id, router],
    );

    const handleOpenChange = useCallback(
        (isOpen: boolean) => {
            setOpen(isOpen);
            if (isOpen) {
                fetchPlaylists();
            }
        },
        [fetchPlaylists],
    );

    // Memoize tags
    const tagElements = useMemo(
        () =>
            tags?.map((tag: string, i: number) => (
                <Link
                    href={`/tag/${convertToHyphenated(tag)}`}
                    className="bg-purple-dark text-[14px] px-3 py-1.5 text-light hover:bg-primary hover:text-white transition-colors duration-200"
                    key={i}
                    prefetch={false}
                >
                    {formatSlugToTitle(tag)}
                </Link>
            )),
        [tags],
    );

    // Memoize categories
    const categoryElements = useMemo(
        () =>
            categories?.map((category: string, i: number) => (
                <Link
                    href={`/categories/${convertToHyphenated(category)}`}
                    className="bg-purple-dark text-clip overflow-hidden whitespace-nowrap text-[14px] p-3 py-2.5 text-light hover:bg-primary hover:text-white transition-colors duration-200"
                    key={i}
                    prefetch={false}
                >
                    {formatSlugToTitle(category)}
                </Link>
            )),
        [categories],
    );

    if (!video) return null;

    return (
        <div className={cn("w-full mb-6 flex justify-start", className)}>
            <div className="basis-full flex flex-col border-white bg-purple-darker lg:basis-[80%]">
                {/* Video Player */}
                <CustomVideoPlayer video={video} />

                {/* Video Info Section */}
                <div className="flex mt-4 px-5 pb-8 flex-col md:flex-row gap-3 justify-between">
                    <div>
                        <h2 className="lg:text-lg  line-clamp-2 ">{metaTitle}</h2>
                        <div className="flex text-light">
                            <span className="flex text-sm items-center">
                                <span className="text-[12px]">{formattedViews} Views</span>
                                <Dot className="h-7 w-7" />
                            </span>
                            <span className="flex text-sm items-center">
                                <span className="text-[12px]">{formattedTimeAgo}</span>
                            </span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex h-12 gap-2">
                        <div className="flex gap-3 h-full items-center">
                            <StatButton
                                onClick={handleLike}
                                icon={ThumbsUp}
                                count={Number(likes) <= 0 ? "0" : formattedLikes}
                                tooltip="Like"
                                loading={loading}
                            />

                            <StatButton
                                onClick={handleDislike}
                                icon={ThumbsDown}
                                count={Number(dislikes) <= 0 ? "0" : formattedDislikes}
                                tooltip="Dislike"
                                loading={loading}
                            />

                            <StatButton icon={MessageCircle} tooltip="Comments" href="#comments" />

                            {/* Add To Dialog - Fixed with proper DialogTrigger */}
                            <Dialog open={open} onOpenChange={handleOpenChange}>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <DialogTrigger asChild>
                                                <div className="p-3 bg-purple-dark cursor-pointer flex items-center gap-3 hover:bg-primary hover:text-white text-light transition-colors duration-200">
                                                    <CirclePlus className="h-5 w-5 shrink-0" />
                                                </div>
                                            </DialogTrigger>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Add To</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>

                                <DialogContent className="border-none w-100 -mt-24 bg-purple-darker rounded-none">
                                    <DialogHeader>
                                        <DialogTitle className="mb-6 font-light">
                                            Add to
                                        </DialogTitle>
                                        <DialogDescription className="space-y-3">
                                            <Button
                                                onClick={handleFavouriteVideo}
                                                disabled={loading}
                                                className="w-full cursor-pointer py-6 text-light bg-purple-dark font-light rounded-none hover:bg-primary transition-colors"
                                            >
                                                Favourites
                                            </Button>

                                            <Button
                                                onClick={handleWatchLater}
                                                disabled={loading}
                                                className="w-full cursor-pointer py-6 text-light bg-purple-dark font-light rounded-none hover:bg-primary transition-colors"
                                            >
                                                Watch later
                                            </Button>

                                            <div>
                                                <DialogTitle className="mb-6 text-white mt-3 font-light">
                                                    PlayLists
                                                </DialogTitle>
                                                <div className="space-y-3">
                                                    {playlists?.map((item: Playlist) => (
                                                        <Button
                                                            onClick={() =>
                                                                handleAddVideoToPlaylist(item.id)
                                                            }
                                                            key={item.id}
                                                            disabled={loading}
                                                            className="w-full text-left py-6 cursor-pointer text-light bg-purple-dark font-light rounded-none hover:bg-primary transition-colors"
                                                        >
                                                            {item.title}
                                                        </Button>
                                                    ))}
                                                </div>
                                            </div>
                                        </DialogDescription>
                                    </DialogHeader>
                                </DialogContent>
                            </Dialog>

                            <StatButton icon={Flag} tooltip="Report" />
                        </div>
                    </div>
                </div>

                {/* Categories Section */}
                {categoryElements && categoryElements.length > 0 && (
                    <div className="w-full md:max-w-2/3 p-3 flex flex-row flex-wrap items-center gap-3">
                        {/* <span className="text-[13px] text-light font-semibold">Categories:</span> */}
                        {categoryElements}
                    </div>
                )}

                {/* Tags Section */}
                <div className="flex py-5 w-full p-3 flex-row flex-wrap gap-3">{tagElements}</div>
            </div>

            {children && <div className="w-1/4">{children}</div>}
        </div>
    );
};

export default React.memo(VideoPlayer);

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
import {CirclePlus, Dot, Flag, MessageCircle, ThumbsDown, ThumbsUp} from "lucide-react";
import Link from "next/link";
import React, {useState, useEffect} from "react";
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from "@/components/ui/tooltip";
import {toast} from "sonner";
import SuccessToast from "@/components/Toasts/SuccessToast";
import ErrorToast from "@/components/Toasts/ErrorToast";
import {useAuth} from "@clerk/nextjs";
import {useParams, useRouter} from "next/navigation";
import CustomVideoPlayer from "./CustomVideoPlayer";

import {addToFavorites, addWatchLater, handleLikeOrDislike} from "@/server-actions/user.action";
import {Playlist, addVideoToPlaylist, getPlaylistsByUserId} from "@/server-actions/playlist.action";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {Button} from "@/components/ui/button";
import {Video} from "@/types/video";

interface Prop {
    className?: string;
    numOfComments?: number;
    children?: React.ReactNode;
    video: Video;
}

const VideoPlayer = ({className, children, video}: Prop) => {
    const {
        id,
        views,
        tags,
        likes,
        dislikes,

        title,
        createdAt,
    } = video;
    const {userId} = useAuth();
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = React.useState(false);

    const router = useRouter();

    // get the user playlists
    const [playlists, setPlaylists] = useState<Playlist[]>([]);

    useEffect(() => {
        async function fetchPlaylists() {
            if (!userId) return;
            const res = await getPlaylistsByUserId(userId);
            if (res.success) {
                setPlaylists(res.playlists ?? []);
            }
        }

        if (userId) fetchPlaylists();
    }, [userId]);

    const handleLike = async () => {
        if (!userId) {
            toast.custom(() => (
                <ErrorToast message="Please log in to like the video!"/>
            ));
            return;
        }

        setLoading(true);
        try {
            await handleLikeOrDislike({
                videoId: video.videoId || "",
                userId,
                action: "like",
            });
            toast.custom(() => <SuccessToast message="Video liked successfully!"/>);
            router.refresh();
        } catch (error: any) {
            console.error("Error liking video:", error);
            toast.custom(() => <ErrorToast message={error.message || "Error"}/>);
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const handleDislike = async () => {
        if (!userId) {
            toast.custom(() => (
                <ErrorToast message="Please log in to dislike the video!"/>
            ));
            return;
        }

        setLoading(true);
        try {
            await handleLikeOrDislike({
                videoId: video.videoId || "",
                userId,
                action: "dislike",
            });
            toast.custom(() => (
                <SuccessToast message="Video disliked successfully!"/>
            ));
            router.refresh();
        } catch (error: any) {
            console.error("Error disliking video:", error);
            toast.custom(() => <ErrorToast message={error.message || "Error"}/>);
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const handleWatchLater = async () => {
        if (!userId) {
            toast.custom(() => (
                <ErrorToast message="Please log in to save the video!"/>
            ));
            return;
        }

        setLoading(true);
        try {
            const response: any = await addWatchLater({
                videoId: id || "",
                userId,
            });
            toast.custom(() => (
                <SuccessToast message={`Video ${title} ${response.message}`}/>
            ));
            router.refresh();
        } catch (error: any) {
            console.error("Error saving video:", error);
            toast.custom(() => <ErrorToast message={error.message || "Error"}/>);
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const handleFavouriteVideo = async () => {
        if (!userId) {
            toast.custom(() => (
                <ErrorToast message="Please log in to favorite the video!"/>
            ));
            return;
        }

        setLoading(true);
        try {
            const videoId = id || "";
            const response: any = await addToFavorites({userId, videoId});
            toast.custom(() => <SuccessToast message={`Video ${title} ${response.message}`}/>);
            router.refresh();
        } catch (error: any) {
            console.error("Error favoriting video:", error);
            toast.custom(() => <ErrorToast message={error.message || "Error"}/>);
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    const handleAddVideoToPlaylist = async (playlistId: any) => {
        if (!userId) {
            toast.custom(() => (
                <ErrorToast message="Please log in to like the video!"/>
            ));
            return;
        }

        setLoading(true);
        try {
            const response: any = await addVideoToPlaylist({
                playlistId,
                videoId: id || "",
            });
            if (response.success) {
                toast.custom(() => <SuccessToast message={`${response.message}`}/>);
            } else {
                toast.custom(() => <ErrorToast message={response.message || response.error}/>);
            }
            router.refresh();
        } catch (error: any) {
            console.error("Error adding video:", error);
            toast.custom(() => <ErrorToast message={error.message || "Error"}/>);
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };
    // if (loading) {
    //   return <div className="text-center text-white">Loading video...</div>;
    // }

    if (!video) {
        return null;
    }

    return (
        <div className={cn("w-full mb-6 flex justify-start", className)}>
            <div className="basis-full flex flex-col border-white bg-purple-darker  lg:basis-[80%]">
                <CustomVideoPlayer video={video}/>

                <div className="flex  mt-4 px-5 pb-8 flex-col md:flex-row gap-3 justify-between">
                    <div className="">
                        <h2 className="text-lg ">{formatMetaDataTitle(title)}</h2>
                        <div className="flex text-light">
                            <span className="flex text-sm items-center">
                                <span className="text-[12px]">
                                    {formatLargeNumber(views)} Views
                                </span>
                                <Dot className="h-7 w-7"/>
                            </span>
                            <span className="flex text-sm items-center">
                                <span className="text-[12px]">{timeAgo(createdAt.toString())}</span>
                            </span>
                        </div>
                    </div>

                    <div className="flex h-12 gap-2">
                        <div className={cn("flex gap-3 h-full items-center")}>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger
                                        onClick={handleLike}
                                        className="p-3 bg-purple-dark cursor-pointer flex items-center gap-3 hover:bg-lime-500 hover:text-white text-light"
                                    >
                                        <ThumbsUp className="h-5 w-5 shrink-0"/>
                                        <p className="text-[14px]">
                                            {Number(likes) <= 0 ? "0" : formatLargeNumber(likes)}
                                        </p>
                                    </TooltipTrigger>
                                    <TooltipContent className={'bg-primary text-white'}>
                                        <p>Like</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger
                                        onClick={handleDislike}
                                        className="p-3 cursor-pointer bg-purple-dark flex items-center gap-3 hover:bg-primary hover:text-white text-light"
                                    >
                                        <ThumbsDown className="h-5 w-5 shrink-0"/>
                                        <p className="text-[14px]">
                                            {Number(dislikes) <= 0
                                                ? "0"
                                                : formatLargeNumber(dislikes)}
                                        </p>
                                    </TooltipTrigger>
                                    <TooltipContent className={'bg-primary text-white'}>
                                        <p>Dislike</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger
                                        className="p-3 cursor-pointer bg-purple-dark flex items-center gap-3 hover:bg-primary hover:text-white text-light"
                                        asChild
                                    >
                                        <Link href="#comments">
                                            <MessageCircle className="h-5 w-5 shrink-0"/>
                                        </Link>
                                    </TooltipTrigger>
                                    <TooltipContent className={'bg-primary text-white'}>
                                        <p>Comments</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger
                                        className="p-3 cursor-pointer bg-purple-dark flex items-center gap-3 hover:bg-primary hover:text-white text-light"
                                    >
                                        <>
                                            <Dialog open={open} onOpenChange={setOpen}>
                                                <DialogTrigger>
                                                    <CirclePlus className="h-5 w-5 shrink-0"/>
                                                </DialogTrigger>
                                                <DialogContent
                                                    className="border-none w-100 -mt-24 bg-purple-darker  rounded-none">
                                                    <DialogHeader>
                                                        <DialogTitle className="mb-6 font-light">
                                                            Add to
                                                        </DialogTitle>
                                                        <DialogDescription className="space-y-3">
                                                            <Button
                                                                onClick={handleFavouriteVideo}
                                                                className="w-full cursor-pointer py-6 text-light bg-purple-dark font-light bg rounded-none"
                                                            >
                                                                Favourites
                                                            </Button>

                                                            <Button
                                                                onClick={handleWatchLater}
                                                                className="w-full cursor-pointer py-6 text-light bg-purple-dark font-light bg rounded-none"
                                                            >
                                                                Watch later
                                                            </Button>
                                                            <div>
                                                                <DialogTitle
                                                                    className="mb-6 text-white mt-3  font-light">
                                                                    PlayLists
                                                                </DialogTitle>

                                                                <div className="space-y-3">
                                                                    {playlists?.map((item: any) => (
                                                                        <Button
                                                                            onClick={() =>
                                                                                handleAddVideoToPlaylist(
                                                                                    item.id,
                                                                                )
                                                                            }
                                                                            key={item.id}
                                                                            className="w-full text-left py-6 cursor-pointer text-light bg-purple-dark font-light bg rounded-none"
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
                                        </>
                                    </TooltipTrigger>
                                    <TooltipContent className={'bg-primary text-white'}>
                                        <p>Add To</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger
                                        className="p-3 cursor-pointer bg-purple-dark flex items-center gap-3 hover:bg-primary hover:text-white text-light"
                                    >
                                        <Flag className="h-5 w-5 shrink-0"/>
                                    </TooltipTrigger>
                                    <TooltipContent className={'bg-primary text-white'}>
                                        <p>Report</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>
                    </div>
                </div>

                <div className="flex py-5   w-full  border-red-800 p-3  flex-row flex-wrap gap-3">
                    {tags?.map((tag: string, i: number) => (
                        <Link
                            href={`/tag/${convertToHyphenated(tag)}`}
                            className="bg-purple-dark text-[14px] px-3 py-1.5 text-light hover:bg-primary hover:text-white"
                            key={i}
                        >
                            {formatSlugToTitle(tag)}
                        </Link>
                    ))}
                </div>
            </div>

            {children && <div className="w-1/4">{children}</div>}
        </div>
    );
};

export default VideoPlayer;

"use client";
import React, {useEffect, useState} from "react";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import Edit from "./Edit";
import ChangePasswordForm from "./ChangePasswordForm";
import {useRouter, useSearchParams} from "next/navigation";
import {cn} from "@/lib/utils";
import VideoList from "../(videos)/videos/VideoList";
import {toast} from "sonner";
import ErrorToast from "@/components/Toasts/ErrorToast";
import {useAuth} from "@clerk/nextjs";
import VideoListSkeleton from "@/components/VideoListSkeleton";
import PlayList from "./PlayList";
import {getFavoriteVideos, getWatchHistoryVideos, getWatchLaterVideos} from "@/server-actions/user.action";
import {getPlaylistsByUserId} from "@/server-actions/playlist.action";

const dropDownItems = [
    {name: "Favorites", value: "favorites"},
    {name: "Watch later", value: "watch-later"},
    {name: "Watch history", value: "watch-history"},
    {name: "Playlists", value: "playlists"},
];

const TabMenu = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentTab = searchParams.get("tab") || "favorites"; // Default to "favorites"

    const [activeTab, setActiveTab] = useState(currentTab);
    const [videos, setVideos] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [playlist, setPlaylist] = useState<PlaylistStats[]>([]);

    const {userId, isLoaded} = useAuth();

    useEffect(() => {
        if (isLoaded && userId) {
            setActiveTab(currentTab);
            fetchVideos(currentTab);
        }
    }, [currentTab, isLoaded, userId]);

    const fetchVideos = async (tab: string) => {
        setVideos([]);
        setLoading(true);
        try {
            let response: any;
            switch (tab) {
                case "favorites":
                    if (userId) {
                        response = await getFavoriteVideos({uid: userId});
                        if (response.success && response.data) {
                            setVideos(response.data as any[]);
                        } else {
                            toast.custom(() => <ErrorToast message={response.error || "Failed to fetch videos"}/>);
                        }
                    } else {
                        throw new Error("User ID is not available");
                    }
                    break;
                case "watch-later":
                    if (userId) {
                        response = await getWatchLaterVideos({uid: userId});
                        console.log("response from db", response);
                        if (response.success && response.data) {
                            setVideos(response.data as any[]);
                        } else {
                            toast.custom(() => <ErrorToast message={response.error || "Failed to fetch videos"}/>);
                        }
                    } else {
                        throw new Error("User ID is not available");
                    }
                    break;
                case "watch-history":
                    if (userId) {
                        response = await getWatchHistoryVideos({uid: userId});
                        if (response.success && response.data) {
                            setVideos(response.data as any[]);
                        } else {
                            toast.custom(() => <ErrorToast message={response.error || "Failed to fetch videos"}/>);
                        }
                    } else {
                        throw new Error("User ID is not available");
                    }
                    break;
                case "playlists":
                    // get your playlists
                    if (userId) {
                        const res = await getPlaylistsByUserId(userId);
                        if (res.success && res.playlists) {
                            // transform playlists data
                            const stats: PlaylistStats[] = res.playlists.map((playlist: any) => ({
                                playlistId: playlist.id,
                                title: playlist.title,
                                views: 0,
                                videoCount: playlist.videos?.length || 0,
                                subscriberCount: 0,
                                user: {
                                    uid: userId,
                                    username: "",
                                    _id: userId,
                                },
                                videos: playlist.videos || [],
                                description: playlist.description || "",
                                visibility: "Public",
                                createdAt: playlist.createdAt?.toString() || "",
                                updatedAt: playlist.updatedAt?.toString() || "",
                            }));
                            setPlaylist(stats);
                        } else {
                            toast.custom(() => <ErrorToast message={res.error || "Failed to fetch playlists"}/>);
                        }
                    } else {
                        throw new Error("User ID is not available");
                    }
                    break;
                default:
                    response = {videos: []};
                    setVideos([]);
                    break;
            }
        } catch (error: any) {
            console.error("Error fetching videos:", error);
            toast.custom(() => <ErrorToast message={"Error fetching videos"}/>);
            setVideos([]);
        } finally {
            setLoading(false);
        }
    };

    const handleTabChange = (value: string) => {
        setActiveTab(value);
        router.push(`?tab=${value}`, {scroll: true});
    };

    return (
        <Tabs value={activeTab} onValueChange={handleTabChange} className="bg-purple-dark w-full">
            <TabsList
                className="lg:w-1/2 border-b  underline-offset-2 w-full gap-5 md:gap-0 overflow-x-auto bg-purple-dark rounded-full border-stone-600">
                {dropDownItems.map((item) => (
                    <TabsTrigger
                        key={item.value}
                        className="font-normal border-0 rounded-none border-primary data-[state=active]:border-b-4 p-0 cursor-pointer"
                        value={item.value}
                    >
                        {item.name}
                    </TabsTrigger>
                ))}
                <TabsTrigger
                    value="edit"
                    className={cn(
                        "font-normal border-0 lg:hidden rounded-none border-primary data-[state=active]:border-b-4 p-0 cursor-pointer",
                        currentTab === "edit" && "lg:block",
                    )}
                >
                    Edit
                </TabsTrigger>
                <TabsTrigger
                    value="change-password"
                    className="font-normal border-0 lg:hidden rounded-none border-primary data-[state=active]:border-b-4 p-0 cursor-pointer"
                >
                    Change Password
                </TabsTrigger>
            </TabsList>
            <div className=" -mt-4 border-stone-700 mb-6">
                <TabsContent className="" value="favorites">
                    {loading ? <VideoListSkeleton/> : <VideoList videos={videos}/>}
                </TabsContent>
                <TabsContent value="watch-later">
                    {loading ? <VideoListSkeleton/> : <VideoList videos={videos}/>}
                </TabsContent>
                <TabsContent value="watch-history">
                    {loading ? <VideoListSkeleton/> : <VideoList videos={videos}/>}
                </TabsContent>
                <TabsContent value="playlists">
                    {loading ? (
                        <VideoListSkeleton/>
                    ) : (
                        <PlayList playlists={playlist} userId={userId}/>
                    )}
                </TabsContent>
                <TabsContent className="pt-8" value="edit">
                    <Edit/>
                </TabsContent>
                <TabsContent value="change-password" className="lg:hidden">
                    <ChangePasswordForm/>
                </TabsContent>
            </div>
        </Tabs>
    );
};

export default TabMenu;

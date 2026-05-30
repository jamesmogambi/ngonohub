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
    const [playlist, setPlaylist] = useState<any[]>([]);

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
            let response;
            switch (tab) {
                // TODO:// IMPLEMENT LOGIC FOR FETCHING FAVORITES
                case "favorites":
                case "watch-later":
                    if (userId) {
                        // response = await getWatchLaterVideos({ uid: userId });
                        console.log("response from db", response);
                    } else {
                        throw new Error("User ID is not available");
                    }
                    break;
                case "watch-history":
                    // Add logic for fetching watch history
                    // const history = await getUserWatchHistory();
                    response = {videos: history};

                    break;
                case "playlists":
                    // get your playlists
                    if (userId) {
                        // const res = await getPlaylistsByUserId(userId);
                        // const res =[]
                        //   console.log("playlists from db", res);
                        //   console.log("playlists from db", res);

                        // transform playlists data
                        // const stats = res.playlists.map((playlist: any) => ({
                        //   playlistId: playlist._id.toString(),
                        //   title: playlist.title,
                        //   views: playlist.views || 0,
                        //   videoCount: playlist.videos?.length || 0,
                        //   subscriberCount: playlist.subscribers?.length || 0,
                        //   user: playlist.user,
                        //   videos: playlist.videos || [],
                        //   description: playlist.description || "",
                        //   visibility: playlist.visibility || "Public",
                        //   createdAt: playlist.createdAt,
                        //   updatedAt: playlist.updatedAt,
                        // }));
                        // console.log("plalyoist stats", stats);

                        setPlaylist([]);
                    } else {
                        throw new Error("User ID is not available");
                    }
                    setLoading(false);

                    break;
                default:
                    response = {videos: []};
                    break;
            }
            setVideos([]);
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
        <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="bg-purple-dark w-full"
        >
            <TabsList
                className="lg:w-1/2 border-0 underline-offset-2 w-full gap-5 md:gap-0 overflow-x-auto bg-purple-dark rounded-full border-stone-700">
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
                        currentTab === "edit" && "lg:block"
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
                <TabsContent value="edit">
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

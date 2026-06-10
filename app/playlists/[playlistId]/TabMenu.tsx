"use client";
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter } from "next/navigation";
import VideoList from "@/app/(videos)/videos/VideoList";
import { formatSlugToTitle } from "@/lib/utils";

const dropDownItems = [
    { name: "Videos", value: "videos" },
    { name: "Info", value: "info" },
];
interface Prop {
    className?: string;
    playlist: any;
    videos: any;
}
const TabMenu = ({ playlist, className, videos }: Prop) => {
    const [activeTab, setActiveTab] = useState("videos");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    console.log("playlist section data", playlist);

    console.log("user palylist username", playlist.user);

    const handleTabChange = (value: string) => {
        setActiveTab(value);
        router.push(`?tab=${value}`, { scroll: false });
    };

    const { user, title } = playlist;
    return (
        <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="bg-purple-dark w-full mt-4"
        >
            <TabsList className="lg:w-1/5 underline-offset-2 w-full gap-5 md:gap-0 overflow-x-auto bg-purple-dark rounded-full border-stone-700">
                {dropDownItems.map((item) => (
                    <TabsTrigger
                        key={item.value}
                        className="font-normal border-0 rounded-none border-primary data-[state=active]:border-b-4 p-0 cursor-pointer"
                        value={item.value}
                    >
                        {item.name}
                    </TabsTrigger>
                ))}
            </TabsList>

            <div className=" -mt-4 border-stone-700 mb-6">
                <TabsContent className="" value="videos">
                    <VideoList videos={videos} />
                </TabsContent>
                <TabsContent className="pt-5 border-0" value="info">
                    {/* TODO:// GET PLAYLIST BY ID  OR USER BY ID*/}
                    {/* <VideoList videos={videos} /> */}
                    <div className="bg-purple-darker w-full p-7">
                        <p className=" ">
                            Username :{" "}
                            <span className="text-primary  ">{user?.username && user?.name}</span>
                        </p>
                        <p className=" ">{formatSlugToTitle(title)}</p>
                    </div>
                </TabsContent>
            </div>
        </Tabs>
    );
};

export default TabMenu;

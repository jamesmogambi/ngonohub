import React from "react";
import PlaylistHeader from "./PlaylistHeader";
import TabMenu from "../TabMenu";
// import { getPlaylistsById, getPlaylistsByUserId } from "@/actions/playlist";
// import { getUser, getUserInfo } from "@/actions/user";
import {formatSlugToTitle} from "@/lib/utils";
import {auth} from "@clerk/nextjs/server";
// import { getVideosByIds } from "@/actions/video";
import {Metadata, ResolvingMetadata} from "next";

interface Prop {
    params: {
        playlistId?: string;
        slugName: string;
    };
}

type Props = {
    params: Promise<{ slug: string; playlistid: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
    {params, searchParams}: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    // read route params
    const {slug, playlistid} = await params;

    // fetch data

    // optionally access and extend (rather than replace) parent metadata
    // const previousImages = (await parent).openGraph?.images || [];

    return {
        title: `${formatSlugToTitle(slug)} Playlist - NaiPorn.com`,
        // openGraph: {
        //   images: [
        //     `https://image.mux.com/${video.muxPlaybackId}/thumbnail.jpg?`,
        //     ...previousImages,
        //   ],
        // },
    };
}

const page = async ({
                        params,
                        searchParams,
                    }: {
    params: Promise<{ slug: string; playlistId: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
    // get user info

    //   const user = await getUserInfo();

    const {slug, playlistId} = await params;
    const query = await searchParams;

    const {userId} = await auth();
    if (!userId) return null;

    const res: any = {}; // await getPlaylistsById(playlistId);
    const playListVideos: any[] = []; // await getVideosByIds(res.playlist.videos);

    return (
        <div className="">
            <PlaylistHeader playlist={res?.playlist} videos={playListVideos}/>

            <div>
                <TabMenu playlist={res?.playlist} videos={playListVideos}/>
            </div>
        </div>
    );
};

export default page;

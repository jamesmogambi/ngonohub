// import { getPublicPlaylists } from "@/actions/playlist";
import React from "react";
import PlayList from "../members/PlayList";
import PublicPlayList from "./PublicPlaylist";
import { Metadata } from "next";
import { getBaseUrl, SITE_NAME } from "@/lib/metadata";

export const metadata: Metadata = {
    title: `Porn Playlists - ${SITE_NAME} Adult Video Collections`,
    description: `Browse public porn playlists and video collections from Kenya on ${SITE_NAME}.`,
    keywords: ["porn playlists", "kenyan porn", "xxx videos", "adult collections"],
    alternates: {
        canonical: "/playlists",
    },
};

const page = async ({
    params,
    searchParams,
}: {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
    // GET ALL PUBLIC PLAYLISTS

    const res: any = { playlists: [] }; // await getPublicPlaylists();

    console.log("s stats========", res);

    return (
        <div className="text-5xl py-6">
            <div className="">
                <h1 className="text-2xl font-black text-primary mb-6">Porn Playlists</h1>
            </div>
            <PublicPlayList playlists={res.playlists} />
        </div>
    );
};

export default page;

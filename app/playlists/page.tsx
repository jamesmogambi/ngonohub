import { getPublicPlaylists } from "@/actions/playlist";
import React from "react";
import PlayList from "../members/PlayList";
import PublicPlayList from "./PublicPlaylist";

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  // GET ALL PUBLIC PLAYLISTS

  const res: any = await getPublicPlaylists();

  // console.log("public playlists******", res);

  const stats = res.playlists.map((playlist: any) => ({
    playlistId: playlist._id.toString(),
    title: playlist.title,
    views: playlist.views || 0,
    videoCount: playlist.videos?.length || 0,
    subscriberCount: playlist.subscribers?.length || 0,
    user: playlist.user,
    videos: playlist.videos || [],
    description: playlist.description || "",
    visibility: playlist.visibility || "Public",
    createdAt: playlist.createdAt,
    updatedAt: playlist.updatedAt,
  }));
  // console.log("plalis stats========", stats);

  return (
    <div className="text-5xl py-6">
      <div className="">
        <h3 className="text-3xl ">Porn Playlists</h3>
      </div>
      <PublicPlayList playlists={stats} />
    </div>
  );
};

export default page;

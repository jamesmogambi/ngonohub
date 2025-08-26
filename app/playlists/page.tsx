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

  console.log("plalist stats========", res);

  return (
    <div className="text-5xl py-6">
      <div className="">
        <h3 className="text-3xl ">Porn Playlists</h3>
      </div>
      <PublicPlayList playlists={res.playlists} />
    </div>
  );
};

export default page;

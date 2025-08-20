import React from "react";
import PlaylistHeader from "./PlaylistHeader";
import TabMenu from "../TabMenu";
import { getPlaylistsById, getPlaylistsByUserId } from "@/actions/playlist";
import { getUser, getUserInfo } from "@/actions/user";
import { convertToObjectID } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";
import { getVideosByIds } from "@/actions/video";

interface Prop {
  params: {
    playlistId?: string;
    slugName: string;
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

  const { slug, playlistId } = await params;
  const query = await searchParams;

  const { userId } = await auth();
  if (!userId) return null;

  const res = await getPlaylistsById(playlistId);
  console.log("playlists of my a/c", res.playlist);
  const playListVideos = await getVideosByIds(res.playlist.videos);

  return (
    <div>
      <PlaylistHeader playlist={res.playlist} videos={playListVideos} />

      <div>
        <TabMenu />
      </div>
    </div>
  );
};

export default page;

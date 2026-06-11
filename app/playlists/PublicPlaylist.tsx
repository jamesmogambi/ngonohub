import EmptyList from "@/components/EmptyList";
import { Button } from "@/components/ui/button";
import React from "react";
import PlayListThumbnail from "../members/PlayListThumbnail";
import { Stats } from "fs";
import Thumbnail from "./Thumbnail";

interface Props {
    playlists: any[];
}
const PublicPlayList = ({ playlists }: Props) => {
    console.log("playlist from thumbnail--->>>>>", playlists);

    if (playlists.length === 0) {
        return (
            <div className="">
                <EmptyList />
            </div>
        );
    }
    return (
        <div>
            <div className="flex justify-end">
                {/* <div>
          <PlayListForm />
        </div> */}
            </div>

            {/* // render playlists */}
            <div className="grid grid-cols-1 py-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 w-full">
                {playlists.map((playlist, o) => (
                    <Thumbnail key={playlist._id} playlist={playlist} />
                    //   <PlayListThumbnail key={o} playlist={playlists} />
                ))}
            </div>
        </div>
    );
};

export default PublicPlayList;

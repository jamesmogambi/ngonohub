import EmptyList from "@/components/EmptyList";
import {Button} from "@/components/ui/button";
import React from "react";
import PlayListForm from "./PlayListForm";
import PlayListThumbnail from "./PlayListThumbnail";

interface Props {
    playlists: PlaylistStats[];
    userId?: string | null;
}

const PlayList = ({playlists, userId}: Props) => {
    if (playlists.length === 0) {
        return (
            <div className="">
                <div className="flex justify-end">
                    <div>
                        <PlayListForm/>
                    </div>
                </div>
                <EmptyList/>
            </div>
        );
    }
    return (
        <div>
            <div className="flex justify-end">
                <div>
                    <PlayListForm/>
                </div>
            </div>

            {/* // render playlists */}
            <div
                className="grid grid-cols-1 py-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 w-full">
                {playlists.map((playlist, o) => (
                    <PlayListThumbnail key={playlist.playlistId + o} playlist={playlist}/>
                ))}
            </div>
        </div>
    );
};

export default PlayList;

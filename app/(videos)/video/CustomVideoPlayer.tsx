"use client";
import React from "react";
import MuxPlayer from "@mux/mux-player-react";
import {Video} from "@/types/video";
import {useAuth} from "@clerk/nextjs";
import {addToWatchHistory} from "@/server-actions/user.action";

interface Prop {
    video: Video;
    className?: string;
    thumbnail?: string;
}

// Memoize the component after its declaration
const CustomVideoPlayer = ({video, className}: Prop) => {
    const {title, muxPlaybackId, id} = video;
    const {userId} = useAuth();

    const handlePlaybackEvent = async () => {
        if (!userId || !id) return;
        try {
            await addToWatchHistory({userId, videoId: id});
            console.log("Watch history saved");
        } catch (error) {
            console.error("Failed to save watch history:", error);
        }
    };

    return (
        <div className="relative  h-full aspect-video overflow-hidden">
            <MuxPlayer
                playbackId={muxPlaybackId}
                accentColor="#e93458"
                // primaryColor="yellow"
                muted
                renditionOrder="desc"
                placeholder={`https://image.mux.com/${muxPlaybackId}/thumbnail.jpg?`}
                metadata={{
                    videoTitle: title,
                    ViewerUserId: id,
                }}
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover bg-purple-darker"
                onPlay={handlePlaybackEvent}
            />
        </div>
    );
};

export default CustomVideoPlayer;

// "use client";
import React from "react";

// import "next-cloudinary/dist/cld-video-player.css";

import MuxPlayer from "@mux/mux-player-react";
import { saveWatchHistory } from "@/actions/history";

interface Prop {
  video: IVideo;
  className?: string;
  thumbnail?: string;
}

// Memoize the component after its declaration
const CustomVideoPlayer = ({ video, className }: Prop) => {
  const { title, muxPlaybackId, videoId } = video;

  const handlePlaybackEvent = async () => {
    try {
      await saveWatchHistory({ videoId: video.videoId });
      console.log("Watch history saved");
    } catch (error) {
      console.error("Failed to save watch history:", error);
    }
  };

  return (
    <div className="relative w-full h-full aspect-video overflow-hidden">
      <MuxPlayer
        playbackId={muxPlaybackId}
        accentColor="#e93458"
        // primaryColor="yellow"
        muted
        renditionOrder="desc"
        placeholder={`https://image.mux.com/${muxPlaybackId}/thumbnail.jpg?`}
        metadata={{
          videoTitle: title,
          ViewerUserId: videoId,
        }}
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover bg-purple-darker"
        onPlay={handlePlaybackEvent}
        crossOrigin="anonymous"
      />
    </div>
  );
};

export default CustomVideoPlayer;

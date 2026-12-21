import React, { Suspense } from "react";
import VideoThumbnail from "./VideoThumbnail";
import EmptyList from "@/components/EmptyList";
import { Video } from "@/types/video";
import { formatVideoSlug } from "@/lib/utils";

interface Prop {
    videos: Video[];
}

const VideoList = ({ videos }: Prop) => {
    if (videos.length === 0) {
        return (
            <div className="">
                <EmptyList />
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 py-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 w-full">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "ItemList",
                        name: "Video Collection",
                        numberOfItems: videos.length,
                        itemListElement: videos.map((video, index) => ({
                            "@type": "ListItem",
                            position: index,
                            url: `https://ngonohub.site/video/${video.videoId}/${formatVideoSlug(video.title)}`,
                            name: video.title,
                        })),
                    }),
                }}
            />
            {videos.map((video, o) => (
                <VideoThumbnail
                    key={video.id + o.toString() + video.title + video.videoId}
                    video={video}
                />
            ))}
        </div>
    );
};

export default VideoList;

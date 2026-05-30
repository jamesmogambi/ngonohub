"use client";
// import { getPlaylistVideos } from "@/actions/playlist";
// import { getVideosByIds } from "@/actions/video";
import {cn, convertToHyphenated} from "@/lib/utils";
import {Eye, Users, Video} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, {useEffect, useState} from "react";

interface Prop {
    playlist: any;
    className?: string;
}

const Thumbnail = ({playlist, className}: Prop) => {
    const {
        subscriberCount,
        views,
        videoCount,
        title,
        user,
        playlistId,
        videos,
    } = playlist;

    const playListSlug = convertToHyphenated(title);

    const [playListVideos, setVideos] = useState<any>([]);

    useEffect(() => {
        /*
        async function fetchVideos() {
          const data = await getVideosByIds(videos);
          setVideos(data);
        }

        if (videos.length) fetchVideos();
        */
    }, [videos]);

    return (
        <Link
            href={`/playlists/${playlist._id}/${playListSlug}/`}
            className={cn(
                "cursor-pointer group w-full  pb-5 relative overflow-hidden transition",
                className
            )}
        >
            <div className="w-full bg-purple-darker relative h-[140px]">
                {}
                {videos.length > 0 && (
                    <div className="h-full w-full flex ">
                        <div
                            className="w-[66%]"
                            style={{position: "relative", height: "100%"}}
                        >
                            <Image
                                src={`https://image.mux.com/${playListVideos[0]?.muxPlaybackId}/thumbnail.jpg?`}
                                alt="Full cover"
                                fill
                                style={{objectFit: "cover"}}
                                priority
                                className="bg-purple-darker"
                            />
                        </div>

                        {/* // section 2 */}
                        <div className="w-[34%]  flex flex-col gap-2 p-1.5">
                            {playListVideos[1] && (
                                <div className="relative h-1/3">
                                    <Image
                                        src={`https://image.mux.com/${playListVideos[1]?.muxPlaybackId}/thumbnail.jpg?`}
                                        alt="Full cover"
                                        fill
                                        style={{objectFit: "cover"}}
                                        priority
                                        className="bg-purple-darker"
                                    />
                                </div>
                            )}

                            {playListVideos[2] && (
                                <div className="relative h-1/3">
                                    <Image
                                        src={`https://image.mux.com/${playListVideos[2]?.muxPlaybackId}/thumbnail.jpg?`}
                                        alt="Full cover"
                                        fill
                                        style={{objectFit: "cover"}}
                                        priority
                                        className="bg-purple-darker"
                                    />
                                </div>
                            )}
                            {playListVideos[3] && (
                                <div className="relative h-1/3">
                                    <Image
                                        src={`https://image.mux.com/${playListVideos[3]?.muxPlaybackId}/thumbnail.jpg?`}
                                        alt="Full cover"
                                        fill
                                        style={{objectFit: "cover"}}
                                        priority
                                        className="bg-purple-darker"
                                    />
                                </div>
                            )}

                            {/* <div className="relative h-1/3">
                <Image
                  src={`https://image.mux.com/${playListVideos[3]?.muxPlaybackId}/thumbnail.jpg?`}
                  alt="Full cover"
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                />
              </div> */}
                        </div>
                    </div>
                )}
                {/* <Image
          src={`https://image.mux.com/${res[0]?.muxPlaybackId}/thumbnail.jpg?`}
          fill
          priority
          quality={100}
          alt="Video Thumbnail"
          className="absolute bg-green-500 w-full h-full object-cover"
        /> */}
            </div>

            {/* Bottom section */}
            <div>
                <div className="mt-2 text-white text-nowrap text-[16px]">{title}</div>

                <div className="flex mt-1.5 text-[12px] text-[#a5a1ad] gap-4">
                    <div className="flex gap-2 items-center">
                        <Video className="h-4 w-4"/>
                        <span>{playlist?.videos.length}</span>
                    </div>
                    <div className="flex gap-1 items-center">
                        <Eye className="h-4 w-4"/>
                        <span className="uppercase">{playlist?.views}</span>
                    </div>

                    <div className="flex gap-1 items-center">
                        <Users className="h-4 w-4"/>
                        <span className="uppercase">{playlist?.subscribers.length}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Thumbnail;

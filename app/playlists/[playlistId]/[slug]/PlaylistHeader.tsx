import { Button } from "@/components/ui/button";
import { cn, formatLargeNumber, formatSlugToTitle, getFirstLetterUppercase } from "@/lib/utils";

import Image from "next/image";
import React from "react";

interface Prop {
    className?: string;
    playlist: IPlaylist;
    videos?: any[];
}
const PlaylistHeader = ({ className, playlist, videos }: Prop) => {
    // get my play list stats

    return (
        <div
            className={cn(
                "bg-purple-darker inline-flex flex-col items-center md:flex-row justify-between gap-6 p-2 w-full",
                className,
            )}
        >
            {/* //section 1 */}
            <div className="flex flex-col md:flex-row gap-8">
                <div className="bg-purple-dark  flex justify-center items-center relative h-[150px] w-[300px] group">
                    {videos && videos.length > 0 ? (
                        <>
                            <div className="w-full h-full flex">
                                {/* section 1 */}
                                <div className="w-[66%] relative h-full">
                                    <Image
                                        src={`https://image.mux.com/${videos[0]?.muxPlaybackId}/thumbnail.jpg?`}
                                        fill
                                        alt="Full cover"
                                        priority
                                        quality={100}
                                        className="object-cover bg-purple-darker"
                                    />
                                </div>
                                {/* section 2 */}
                                <div className="w-[34%]  flex flex-col gap-2 p-1.5">
                                    {videos[1] && (
                                        <div className="relative h-1/3">
                                            <Image
                                                src={`https://image.mux.com/${videos[1]?.muxPlaybackId}/thumbnail.jpg?`}
                                                alt="Full cover"
                                                fill
                                                style={{ objectFit: "cover" }}
                                                priority
                                                className="bg-purple-darker"
                                            />
                                        </div>
                                    )}

                                    {videos[2] && (
                                        <div className="relative h-1/3">
                                            <Image
                                                src={`https://image.mux.com/${videos[2]?.muxPlaybackId}/thumbnail.jpg?`}
                                                alt="Full cover"
                                                fill
                                                style={{ objectFit: "cover" }}
                                                priority
                                                className="bg-purple-darker"
                                            />
                                        </div>
                                    )}
                                    {videos[3] && (
                                        <div className="relative h-1/3">
                                            <Image
                                                src={`https://image.mux.com/${videos[3]?.muxPlaybackId}/thumbnail.jpg?`}
                                                alt="Full cover"
                                                fill
                                                style={{ objectFit: "cover" }}
                                                priority
                                                className="bg-purple-darker"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <span className="uppercase text-primary text-xl">
                            {getFirstLetterUppercase(playlist?.title || "U")}
                        </span>
                    )}
                </div>

                <div className="flex flex-col gap-3 ">
                    <div className="flex items-center gap-3">
                        <h5 className="capitalize mb-3 text-2xl ">
                            {formatSlugToTitle(playlist?.title)} Playlist
                        </h5>
                    </div>

                    <button
                        // onClick={handleEditClick}
                        className="inline-flex text-white cursor-pointer justify-center font-medium w-2/3  p-2  hover:bg-primary bg-primary hover:shadow-lg"
                    >
                        Subscribe
                    </button>
                </div>
            </div>

            {/* //section 2 */}
            <div className="inline-flex ">
                <div className="px-[34px]  inline-flex  justify-center flex-col items-center  border-r-[0.3px]  border-stone-700">
                    <span className="text-2xl  text-white">{videos?.length}</span>
                    <div className="text-light text-lg ">videos</div>
                </div>
                <div className="px-[34px] inline-flex justify-center flex-col items-center border-r-[0.3px] border-stone-700">
                    <span className="text-2xl  text-white">
                        {formatLargeNumber(playlist?.views)}
                    </span>
                    <div className="text-light text-lg ">views</div>
                </div>
                <div className="px-[34px] inline-flex justify-center flex-col items-center  ">
                    <span className="text-2xl  text-white">{playlist?.subscribers.length}</span>
                    <div className="text-light text-lg ">subscribers</div>
                </div>
            </div>
        </div>
    );
};

export default PlaylistHeader;

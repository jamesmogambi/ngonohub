"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Video } from "@/types/video";
import { useAuth } from "@clerk/nextjs";
import { addToWatchHistory } from "@/server-actions/user.action";

// Dynamically import MuxPlayer with no SSR
const MuxPlayer = dynamic(() => import("@mux/mux-player-react").then((mod) => mod.default), {
    ssr: false,
    loading: () => <VideoPlayerSkeleton />,
});

interface Prop {
    video: Video;
    className?: string;
    thumbnail?: string;
    autoPlay?: boolean;
    loop?: boolean;
    startTime?: number;
}

// Skeleton loader shown while MuxPlayer loads
function VideoPlayerSkeleton() {
    return (
        <div className="relative h-full aspect-video overflow-hidden bg-purple-darker animate-pulse">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-purple-dark/50 flex items-center justify-center">
                    <svg
                        className="w-8 h-8 text-primary/50"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path d="M8 5v14l11-7z" />
                    </svg>
                </div>
            </div>
        </div>
    );
}

// Optimized thumbnail component with blur-up technique
function VideoThumbnail({ playbackId, title }: { playbackId: string; title: string }) {
    const [loaded, setLoaded] = useState(false);

    const thumbnailUrl = useMemo(
        () =>
            `https://image.mux.com/${playbackId}/thumbnail.jpg?width=1280&height=720&fit_mode=smartcrop&time=5`,
        [playbackId],
    );

    const blurUrl = useMemo(
        () => `https://image.mux.com/${playbackId}/thumbnail.jpg?width=30&height=17&time=5`,
        [playbackId],
    );

    return (
        <div className="absolute inset-0">
            {/* Blur placeholder */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
                style={{
                    backgroundImage: `url(${blurUrl})`,
                    backgroundSize: "cover",
                    opacity: loaded ? 0 : 1,
                    filter: "blur(20px)",
                    transform: "scale(1.1)",
                }}
            />
            {/* Full resolution thumbnail */}
            <img
                src={thumbnailUrl}
                alt={`${title} thumbnail`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    loaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setLoaded(true)}
                loading="eager"
                decoding="async"
            />
        </div>
    );
}

const CustomVideoPlayer = ({
    video,
    className,
    autoPlay = false,
    loop = false,
    startTime,
}: Prop) => {
    const { title, muxPlaybackId, id } = video;
    const { userId } = useAuth();
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const playerRef = useRef<any>(null);
    const watchHistorySaved = useRef(false);

    // Memoize thumbnail URLs
    const placeholderUrl = useMemo(
        () =>
            `https://image.mux.com/${muxPlaybackId}/thumbnail.jpg?width=1280&height=720&fit_mode=smartcrop&time=5`,
        [muxPlaybackId],
    );

    // Optimized playback handler with debounce
    const handlePlaybackEvent = useCallback(() => {
        if (!userId || !id || watchHistorySaved.current) return;

        // Mark as saved immediately to prevent duplicate calls
        watchHistorySaved.current = true;

        // Fire and forget - don't await to prevent blocking playback
        addToWatchHistory({ userId, videoId: id }).catch((error) =>
            console.error("Failed to save watch history:", error),
        );
    }, [userId, id]);

    // Handle play event
    const handlePlay = useCallback(() => {
        setIsPlaying(true);
        handlePlaybackEvent();
    }, [handlePlaybackEvent]);

    // Handle pause event
    const handlePause = useCallback(() => {
        setIsPlaying(false);
    }, []);

    // Error handling
    const handleError = useCallback((event: Event) => {
        console.error("MuxPlayer error:", event);
        setHasError(true);
    }, []);

    // Handle when video data is loaded
    const handleLoadedData = useCallback(() => {
        setIsLoaded(true);
        // Set start time if provided
        if (startTime && playerRef.current) {
            playerRef.current.currentTime = startTime;
        }
    }, [startTime]);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        const injectStyles = () => {
            const player = playerRef.current;
            if (!player?.shadowRoot) return false;

            const existing = player.shadowRoot.querySelector("style[data-player-btn-override]");
            if (existing) return true;

            const style = document.createElement("style");
            style.setAttribute("data-player-btn-override", "");
            style.textContent = `
                .center-controls media-play-button {
                    --media-control-background: rgba(0, 0, 0, 0.5) !important;
                }
                :host(:hover) .center-controls media-play-button {
                    --media-control-background: #e93458 !important;
                }
            `;
            player.shadowRoot.appendChild(style);
            return true;
        };

        if (!injectStyles()) {
            interval = setInterval(() => {
                if (injectStyles()) clearInterval(interval);
            }, 50);
        }

        return () => clearInterval(interval);
    }, []);

    // If MuxPlayer fails to load, show thumbnail with message
    if (hasError) {
        return (
            <div className="relative h-full aspect-video overflow-hidden bg-purple-darker">
                <VideoThumbnail playbackId={muxPlaybackId} title={title} />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="text-center">
                        <p className="text-white text-lg mb-2">Video unavailable</p>
                        <p className="text-gray-400 text-sm">Please try again later</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={cn(
                "relative h-full aspect-video overflow-hidden bg-purple-darker",
                className,
            )}
        >
            {/* Static thumbnail until player loads */}
            {!isPlaying && !isLoaded && <VideoThumbnail playbackId={muxPlaybackId} title={title} />}

            <MuxPlayer
                ref={playerRef}
                playbackId={muxPlaybackId}
                primaryColor="#fff"
                secondaryColor="transparent"
                accentColor="#e93458"
                muted={autoPlay}
                autoPlay={autoPlay}
                loop={loop}
                renditionOrder="desc"
                placeholder={placeholderUrl}
                metadata={{
                    video_id: id,
                    video_title: title,
                    player_name: "Kenyan Tapes",
                    viewer_user_id: userId || undefined,
                }}
                preload={autoPlay ? "auto" : "metadata"}
                streamType="on-demand"
                className="absolute inset-0 w-full h-full object-cover"
                onPlay={handlePlay}
                onPause={handlePause}
                onError={handleError}
                onLoadedData={handleLoadedData}
            />
        </div>
    );
};

// Helper function for classnames
function cn(...classes: (string | undefined | false | null)[]) {
    return classes.filter(Boolean).join(" ");
}

// Memoize component with custom comparator
export default React.memo(CustomVideoPlayer, (prevProps, nextProps) => {
    return (
        prevProps.video.muxPlaybackId === nextProps.video.muxPlaybackId &&
        prevProps.video.id === nextProps.video.id &&
        prevProps.video.title === nextProps.video.title &&
        prevProps.autoPlay === nextProps.autoPlay &&
        prevProps.loop === nextProps.loop &&
        prevProps.startTime === nextProps.startTime
    );
});

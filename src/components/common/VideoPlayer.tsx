"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import ReactPlayer from "react-player";
import { Skeleton } from "@/components/ui/skeleton";
import { useAnnouncer } from "@/components/a11y/Announcer";

interface VideoPlayerProps {
  url: string;
  width?: string | number;
  height?: string | number;
  playing?: boolean;
  controls?: boolean;
  title?: string;
}

export function VideoPlayer({
  url,
  width = "100%",
  height = "100%",
  playing: initialPlaying = false,
  controls = true,
  title = "Video Lesson",
}: VideoPlayerProps) {
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(initialPlaying);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const playerRef = useRef<any>(null);
  const { announce } = useAnnouncer();

  useEffect(() => {
    setMounted(true);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const newState = !prev;
      announce(newState ? "Playing" : "Paused", "polite");
      return newState;
    });
  }, [announce]);

  const handleSeek = useCallback(
    (amount: number) => {
      if (playerRef.current) {
        const currentTime = playerRef.current.getCurrentTime();
        playerRef.current.seekTo(currentTime + amount, "seconds");
        announce(
          `Seeked ${amount > 0 ? "forward" : "backward"} ${Math.abs(amount)} seconds`,
          "polite",
        );
      }
    },
    [announce],
  );

  const handleVolume = useCallback(
    (delta: number) => {
      setVolume((prev) => {
        const newVolume = Math.min(1, Math.max(0, prev + delta));
        announce(`Volume ${Math.round(newVolume * 100)}%`, "polite");
        return newVolume;
      });
    },
    [announce],
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const newState = !prev;
      announce(newState ? "Muted" : "Unmuted", "polite");
      return newState;
    });
  }, [announce]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle if the player is in view or focused
      if (document.activeElement?.closest(".video-player-container")) {
        switch (e.key.toLowerCase()) {
          case " ":
          case "k":
            e.preventDefault();
            togglePlay();
            break;
          case "f":
            e.preventDefault();
            const container = document.querySelector(".video-player-container");
            if (container?.requestFullscreen) {
              container.requestFullscreen();
            }
            break;
          case "m":
            e.preventDefault();
            toggleMute();
            break;
          case "arrowright":
            e.preventDefault();
            handleSeek(5);
            break;
          case "arrowleft":
            e.preventDefault();
            handleSeek(-5);
            break;
          case "arrowup":
            e.preventDefault();
            handleVolume(0.1);
            break;
          case "arrowdown":
            e.preventDefault();
            handleVolume(-0.1);
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [togglePlay, toggleMute, handleSeek, handleVolume]);

  if (!mounted) {
    return <Skeleton className="w-full h-full aspect-video rounded-lg" />;
  }

  // Cast to any to avoid React 19 type conflicts
  const Player = ReactPlayer as any;

  return (
    <div
      className="video-player-container relative aspect-video rounded-lg overflow-hidden bg-black focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
      role="region"
      aria-label={title}
    >
      <Player
        ref={playerRef}
        url={url}
        width={width}
        height={height}
        playing={isPlaying}
        volume={volume}
        muted={muted}
        controls={controls}
        config={
          {
            file: {
              attributes: {
                controlsList: "nodownload",
                controlslist: "nodownload",
                onContextMenu: (e: React.SyntheticEvent) => e.preventDefault(),
                "aria-label": title,
              },
            },
          } as any
        }
        className="absolute top-0 left-0"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
}

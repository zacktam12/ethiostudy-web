"use client";

import React, { useRef, useState, useEffect } from "react";
import ReactPlayer from "react-player";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  MoreVertical,
  PictureInPicture2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface VideoPlayerProps {
  url: string;
  onProgress?: (progress: number) => void;
  onTimeUpdate?: (seconds: number) => void;
  onDuration?: (duration: number) => void;
  startTime?: number;
  onEnded?: () => void;
}

interface ProgressState {
  played: number;
  playedSeconds: number;
  loaded: number;
  loadedSeconds: number;
}

export default function VideoPlayer({ 
  url, 
  onProgress, 
  onTimeUpdate, 
  onDuration, 
  startTime = 0,
  onEnded 
}: VideoPlayerProps) {
  const [isClient, setIsClient] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [played, setPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [buffering, setBuffering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState(1);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const playerRef = useRef<any>(null);

  const handlePlayPause = () => {
    if (!isReady) return;
    const isPlaying = !playing;
    setPlaying(isPlaying);
    
    // Sync native video if applicable
    if (playerRef.current && playerRef.current instanceof HTMLVideoElement) {
        if (isPlaying) playerRef.current.play().catch(console.error);
        else playerRef.current.pause();
    }
  };

  const handleToggleMute = () => {
    setMuted(!muted);
    if (playerRef.current && playerRef.current instanceof HTMLVideoElement) {
        playerRef.current.muted = !muted;
    }
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
    setMuted(value[0] === 0);
    if (playerRef.current && playerRef.current instanceof HTMLVideoElement) {
        playerRef.current.volume = value[0];
        playerRef.current.muted = value[0] === 0;
    }
  };

  const handleSeekMouseDown = () => setSeeking(true);

  const handleSeekChange = (value: number[]) => {
    setPlayed(value[0]);
  };

  const seekTo = (seconds: number) => {
    if (playerRef.current instanceof HTMLVideoElement) {
        playerRef.current.currentTime = seconds;
    } else {
        playerRef.current?.seekTo(seconds, "seconds");
    }
    setPlayed(seconds / duration);
  };

  const handleSeekMouseUp = (value: number[]) => {
    setSeeking(false);
    seekTo(value[0] * duration);
  };

  const handleProgress = (state: ProgressState) => {
    if (!seeking) {
      setPlayed(state.played);
      onProgress?.(state.played * 100);
      onTimeUpdate?.(state.playedSeconds);
    }
  };

  const onPlayerReady = (player: any) => {
    setIsReady(true);
    const d = player.getDuration();
    setDuration(d);
    onDuration?.(d);
    
    // Seek to startTime on load
    if (startTime > 0) {
      player.seekTo(startTime, "seconds");
      setPlayed(startTime / d);
    }
    
    setError(null);

    // Attach buffering listeners manually to avoid React 19 prop mismatch warnings
    const internalPlayer = player.getInternalPlayer();
    if (internalPlayer && typeof internalPlayer.addEventListener === "function") {
      internalPlayer.addEventListener("waiting", handleBuffer);
      internalPlayer.addEventListener("playing", handleBufferEnd);
      internalPlayer.addEventListener("canplay", handleBufferEnd);
    }
  };

  const handleBuffer = () => setBuffering(true);
  const handleBufferEnd = () => setBuffering(false);
  const handleError = (err: any) => {
    console.error("Video playback error:", err);
    setError("Failed to load video. Please try again.");
  };

  const handlePlaybackRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (playerRef.current && playerRef.current instanceof HTMLVideoElement) {
        playerRef.current.playbackRate = rate;
    }
  };

  const handlePictureInPicture = async () => {
    let videoElement: HTMLVideoElement | null = null;
    if (playerRef.current instanceof HTMLVideoElement) {
        videoElement = playerRef.current;
    } else {
        videoElement = playerRef.current?.getInternalPlayer() as HTMLVideoElement;
    }

    if (videoElement && document.pictureInPictureEnabled) {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await videoElement.requestPictureInPicture();
        }
      } catch (err) {
        console.error("PiP error:", err);
      }
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (playing) setShowControls(false);
    }, 3000);
  };

  const formatTime = (seconds: number) => {
    const date = new Date(seconds * 1000);
    const hh = date.getUTCHours();
    const mm = date.getUTCMinutes();
    const ss = date.getUTCSeconds().toString().padStart(2, "0");
    if (hh) {
      return `${hh}:${mm.toString().padStart(2, "0")}:${ss}`;
    }
    return `${mm}:${ss}`;
  };

  const handleFullscreen = () => {
    const playerElement = document.querySelector(".player-wrapper");
    if (playerElement?.requestFullscreen) {
      playerElement.requestFullscreen();
    }
  };

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case " ":
        case "k":
          e.preventDefault();
          handlePlayPause();
          break;
        case "arrowleft":
          e.preventDefault();
          seekTo(Math.max(0, (played * duration) - 5));
          break;
        case "arrowright":
          e.preventDefault();
          seekTo(Math.min(duration, (played * duration) + 5));
          break;
        case "m":
          e.preventDefault();
          handleToggleMute();
          break;
        case "f":
          e.preventDefault();
          handleFullscreen();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [playing, muted, played, duration, isReady]);

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      className="player-wrapper relative aspect-video w-full overflow-hidden rounded-xl bg-black group"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => playing && setShowControls(false)}
    >
      {isClient ? (
        (() => {
            const isVideoFile = (u: string) => {
              if (!u) return false;
              // Check if it's a direct video file extension (even with query params)
              const isDirectFile = /\.(mp4|webm|ogv)(\?.*)?$/i.test(u);
              // Check if it's a relative path or absolute path from root
              const isLocalPath = u.startsWith("/") || u.startsWith("./") || u.startsWith("../");
              return isDirectFile || isLocalPath;
            };
          const isLocalFile = isVideoFile(url);
          
          if (isLocalFile) {
            return (
              <video
                ref={playerRef}
                src={url}
                className="w-full h-full object-contain cursor-pointer"
                controls={false}
                muted={muted}
                onClick={handlePlayPause}
                onTimeUpdate={(e: any) => {
                    const video = e.target;
                    handleProgress({
                        played: video.currentTime / video.duration || 0,
                        playedSeconds: video.currentTime,
                        loaded: 0,
                        loadedSeconds: 0
                    });
                }}
                onLoadedMetadata={(e: any) => {
                    setIsReady(true);
                    const d = e.target.duration;
                    setDuration(d);
                    onDuration?.(d);
                    
                    if (startTime > 0 && e.target.currentTime === 0) {
                        e.target.currentTime = startTime;
                        setPlayed(startTime / d);
                    }
                }}
                onWaiting={handleBuffer}
                onPlaying={handleBufferEnd}
                onEnded={onEnded}
                onError={() => setError("Failed to load local video.")}
              />
            );
          }

          const Player = ReactPlayer as any;
          return (
            <Player
              ref={playerRef}
              url={url}
              width="100%"
              height="100%"
              playing={playing}
              volume={volume}
              muted={muted}
              playbackRate={playbackRate}
              onProgress={handleProgress}
              onReady={(p: any) => {
                console.log("Player Ready", p);
                onPlayerReady(p);
              }}
              onError={(e: any) => {
                console.error("Player Error", e);
                handleError(e);
              }}
              onEnded={onEnded}
              progressInterval={100}
              config={{
                youtube: {
                  playerVars: { showinfo: 0, modestbranding: 1, rel: 0 } as any,
                },
              } as any}
            />
          );
        })()
      ) : (
        <div className="w-full h-full bg-black flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-white/20" />
        </div>
      )}

      {/* Buffering Indicator */}
      {buffering && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="bg-black/20 backdrop-blur-sm rounded-full p-4">
            <Loader2 className="h-10 w-10 animate-spin text-white" />
          </div>
        </div>
      )}

      {/* Error Overlay */}
      {error && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/80 p-6 text-center">
          <div className="flex flex-col items-center gap-4 text-white">
            <AlertCircle className="h-12 w-12 text-destructive" />
            <p className="text-lg font-medium">{error}</p>
            <Button variant="outline" onClick={() => window.location.reload()} className="text-white border-white hover:bg-white/20">
              Try Again
            </Button>
          </div>
        </div>
      )}

      {/* Custom Overlay Controls */}
      <div
        className={cn(
          "absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 transition-opacity duration-300",
          showControls || !playing ? "opacity-100" : "opacity-0"
        )}
      >
        {/* Top Controls (optional) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {seeking && (
            <div className="bg-black/50 rounded-full px-6 py-3 text-white backdrop-blur-md">
              <span className="text-2xl font-bold">{formatTime(played * duration)}</span>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <Slider
            value={[played]}
            max={1}
            step={0.001}
            onValueChange={handleSeekChange}
            onPointerDown={handleSeekMouseDown}
            onPointerUp={() => handleSeekMouseUp([played])}
            className="cursor-pointer"
            aria-label="Seek video"
          />
        </div>

        {/* Bottom Controls */}
        <div className="flex items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={handlePlayPause}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 fill-current" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => seekTo(Math.max(0, (played * duration) - 10))}
              aria-label="Seek back 10 seconds"
            >
              <RotateCcw className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2 group/volume">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={handleToggleMute}
                aria-label={muted || volume === 0 ? "Unmute" : "Mute"}
              >
                {muted || volume === 0 ? (
                  <VolumeX className="h-6 w-6" />
                ) : (
                  <Volume2 className="h-6 w-6" />
                )}
              </Button>
              <div className="w-0 overflow-hidden transition-all group-hover/volume:w-24">
                <Slider
                  value={[muted ? 0 : volume]}
                  max={1}
                  step={0.01}
                  onValueChange={handleVolumeChange}
                  className="w-24"
                  aria-label="Volume"
                />
              </div>
            </div>
            <div className="text-sm font-medium tabular-nums ml-2">
              {formatTime(played * duration)} / {formatTime(duration)}
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={handlePictureInPicture}
              aria-label="Picture in Picture"
            >
              <PictureInPicture2 className="h-5 w-5" />
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20"
                  aria-label="Settings"
                >
                  <Settings className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800 text-white">
                <div className="px-2 py-1.5 text-xs font-semibold text-zinc-400">Speed</div>
                {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speed) => (
                  <DropdownMenuItem
                    key={speed}
                    onClick={() => handlePlaybackRateChange(speed)}
                    className={cn(
                      "cursor-pointer focus:bg-white/10 focus:text-white",
                      playbackRate === speed && "bg-primary text-primary-foreground"
                    )}
                  >
                    {speed}x
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={handleFullscreen}
              aria-label="Fullscreen"
            >
              <Maximize className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

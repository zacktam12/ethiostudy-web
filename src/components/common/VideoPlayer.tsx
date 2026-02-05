"use client";

import { useEffect, useState } from "react";
import ReactPlayer from "react-player";
import { Skeleton } from "@/components/ui/skeleton";

interface VideoPlayerProps {
  url: string;
  width?: string | number;
  height?: string | number;
  playing?: boolean;
  controls?: boolean;
}

export function VideoPlayer({
  url,
  width = "100%",
  height = "100%",
  playing = false,
  controls = true,
}: VideoPlayerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Skeleton className="w-full h-full aspect-video rounded-lg" />;
  }

  // Cast to any to avoid React 19 type conflicts
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Player = ReactPlayer as any;

  return (
    <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
      <Player
        src={url}
        width={width}
        height={height}
        playing={playing}
        controls={controls}
        config={{
            file: {
                attributes: {
                    controlsList: 'nodownload',
                    controlslist: 'nodownload',
                    onContextMenu: (e: React.SyntheticEvent) => e.preventDefault()
                }
            }
        } as any}
        className="absolute top-0 left-0"
      />
    </div>
  );
}

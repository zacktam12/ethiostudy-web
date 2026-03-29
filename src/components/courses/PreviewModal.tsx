"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import dynamic from 'next/dynamic';
import { Loader2, X } from "lucide-react";
import { useState, useEffect } from "react";
import { getFileUrl } from "@/lib/utils";
import { useEnrollmentStatus } from "@/features/courses/hooks/useEnrollmentStatus";

// Dynamically import ReactPlayer to avoid hydration mismatch
const ReactPlayer = dynamic(() => import("react-player"), { 
    ssr: false,
    loading: () => <div className="h-full w-full flex items-center justify-center bg-black/10"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
});

interface PreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
  title: string;
  courseId?: string;
  price?: number;
}

export function PreviewModal({ isOpen, onClose, videoUrl, title, courseId, price = 0 }: PreviewModalProps) {
  const [mounted, setMounted] = useState(false);
  const { data: enrollmentData } = useEnrollmentStatus(courseId || "");
  const isEnrolled = enrollmentData?.success && enrollmentData?.data?.isEnrolled;

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] p-0 overflow-hidden bg-black border-slate-800">
        <DialogHeader className="p-4 absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent flex flex-row items-center justify-between">
          <DialogTitle className="text-white text-lg font-medium drop-shadow-md">{title}</DialogTitle>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <X className="h-6 w-6" />
          </button>
        </DialogHeader>
        
        <div className="aspect-video w-full bg-black relative">
            <ReactPlayer
                src={getFileUrl(videoUrl) || "/video1.mp4"}
                width="100%"
                height="100%"
                playing={isOpen}
                controls={true}
                config={{
                    file: {
                        attributes: {
                            controlsList: 'nodownload',
                            controlslist: 'nodownload',
                            onContextMenu: (e: React.SyntheticEvent) => e.preventDefault()
                        }
                    }
                } as any} />
        </div>
        
        {!isEnrolled && (
          <div className="p-4 bg-background border-t border-border">
              <p className="text-sm text-muted-foreground text-center">
                  This is a free preview. <span className="text-primary font-bold cursor-pointer">
                    {price > 0 ? "Buy Course" : "Enroll for Free"}
                  </span> to access full content.
              </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

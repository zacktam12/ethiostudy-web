"use client";

import { useCallback, useState, useEffect } from "react";
import { useDropzone, FileRejection } from "react-dropzone";
import { Upload, X, File as FileIcon, AlertCircle, CheckCircle2, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Image from "next/image";

interface FileUploadProps {
  onUpload: (url: string, file: File) => void;
  accept?: Record<string, string[]>;
  maxSize?: number; // in bytes
  label?: string;
  description?: string;
  value?: string | File | null;
  className?: string;
  type?: "image" | "video" | "file";
  disabled?: boolean;
  variant?: "default" | "compact";
}

export function FileUpload({
  onUpload,
  accept,
  maxSize = 10 * 1024 * 1024, // 10MB default
  label = "Click or drag file to upload",
  description = "SVG, PNG, JPG or GIF (max 10MB)",
  value,
  className,
  type = "file",
  disabled = false,
  variant = "default",
}: FileUploadProps) {
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // Initialize preview safely on client side
  useEffect(() => {
    if (typeof value === "string") {
      setPreview(value);
    } else if (value instanceof File) {
      const url = URL.createObjectURL(value);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreview(null);
    }
  }, [value]);

  const onDrop = useCallback(
    async (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      if (rejectedFiles.length > 0) {
        const rejection = rejectedFiles[0];
        if (rejection.errors[0].code === "file-too-large") {
          setError(`File is too large. Max size is ${Math.round(maxSize / 1024 / 1024)}MB`);
        } else {
          setError("Invalid file type");
        }
        return;
      }

      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];
      setError(null);
      setIsUploading(true);
      setProgress(0);

      try {
        // Simulate upload progress
        const interval = setInterval(() => {
          setProgress((prev) => {
            if (prev >= 95) {
              clearInterval(interval);
              return 95;
            }
            return prev + 5;
          });
        }, 100);

        // TODO: Replace with actual API call
        // const response = await uploadService.upload(file);
        // const url = response.url;
        await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate delay
        const mockUrl = URL.createObjectURL(file); // Mock URL for now

        clearInterval(interval);
        setProgress(100);
        setPreview(mockUrl);
        onUpload(mockUrl, file);
        toast.success("File uploaded successfully");
      } catch (err) {
        console.error("Upload failed", err);
        setError("Upload failed. Please try again.");
        toast.error("Upload failed");
      } finally {
        setIsUploading(false);
      }
    },
    [maxSize, onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxSize,
    maxFiles: 1,
    disabled: disabled || isUploading,
  });

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    setProgress(0);
    setError(null);
    // Ideally we should callback to clear the value in the parent form
  };

  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    setError(null);
    // Logic to re-open dropzone or retry could technically be just clearing error
  };

  return (
    <div className={cn("w-full space-y-3", className)}>
      <div
        {...getRootProps()}
        className={cn(
          "relative border-2 border-dashed rounded-lg transition-all duration-200 cursor-pointer overflow-hidden",
          isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30",
          error ? "border-destructive/50 bg-destructive/5" : "",
          disabled && "opacity-60 cursor-not-allowed hover:border-border hover:bg-transparent",
          preview ? "border-solid border-border p-0" : variant === "compact" ? "p-4" : "p-8"
        )}
      >
        <input {...getInputProps()} />

        {preview ? (
          <div className={cn(
            "relative group w-full h-full flex items-center justify-center bg-black/5 dark:bg-black/20",
             variant === "compact" ? "min-h-[80px]" : "min-h-[200px]"
          )}>
            {type === "image" && (
                <img 
                    src={preview} 
                    alt="Preview" 
                    className="w-full h-full object-contain max-h-[300px]" 
                />
            )}
            {type === "video" && (
                <video 
                    src={preview} 
                    controls 
                    className="w-full h-full max-h-[300px]" 
                />
            )}
             {type === "file" && (
                <div className={cn("flex flex-col items-center text-center", variant === "compact" ? "p-2" : "p-6")}>
                    <div className={cn(
                        "bg-primary/10 rounded-full flex items-center justify-center mb-3",
                        variant === "compact" ? "w-8 h-8" : "w-16 h-16"
                    )}>
                        <FileIcon className={cn("text-primary", variant === "compact" ? "w-4 h-4" : "w-8 h-8")} />
                    </div>
                    <p className={cn("font-medium truncate max-w-[200px]", variant === "compact" ? "text-xs" : "text-sm")}>
                        {typeof value === 'object' && value instanceof File ? value.name : "Uploaded File"}
                    </p>
                </div>
             )}

            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={handleRemove}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            {!isUploading && !error && (
                <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white p-2 text-xs text-center transform translate-y-full group-hover:translate-y-0 transition-transform">
                    Click to replace
                </div>
            )}
          </div>
        ) : (
          <div className={cn("flex flex-col items-center justify-center text-center", variant === "compact" && "flex-row gap-3")}>
             <div className={cn(
                 "rounded-full flex items-center justify-center transition-transform duration-200",
                 isDragActive ? "scale-110 bg-primary/20 text-primary" : "bg-muted text-muted-foreground group-hover:bg-muted/80",
                 variant === "compact" ? "w-8 h-8 mb-0" : "w-12 h-12 mb-4"
             )}>
                <Upload className={cn(variant === "compact" ? "w-4 h-4" : "w-6 h-6")} />
             </div>
            <div className={cn("space-y-1", variant === "compact" && "text-left space-y-0")}>
              <p className={cn("font-medium text-foreground", variant === "compact" ? "text-xs" : "text-sm")}>
                {isUploading ? "Uploading..." : label}
              </p>
              {variant !== "compact" && (
                  <p className="text-xs text-muted-foreground">
                    {description}
                  </p>
              )}
            </div>
          </div>
        )}

        {/* Progress Overlay */}
        {isUploading && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-[1px] flex flex-col items-center justify-center z-20 p-6">
             <div className="w-full max-w-[200px] space-y-2">
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-center text-muted-foreground font-medium">{progress}%</p>
             </div>
          </div>
        )}

         {/* Error State */}
         {error && (
            <div className="absolute inset-0 bg-background/90 flex flex-col items-center justify-center z-20 p-6 text-center">
                <AlertCircle className="w-10 h-10 text-destructive mb-2" />
                <p className="text-sm font-medium text-destructive mb-4">{error}</p>
                <div className="flex gap-2">
                    <Button type="button" variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); setError(null); }}>
                        Cancel
                    </Button>
                     <Button type="button" variant="default" size="sm" onClick={handleRetry}>
                        <RefreshCcw className="w-3 h-3 mr-2" /> Retry
                    </Button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}

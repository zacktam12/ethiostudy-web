"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, FileIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FileUploadDropzoneProps {
  value?: File | null;
  onChange: (file: File | null) => void;
  accept?: Record<string, string[]>;
  maxSize?: number;
  disabled?: boolean;
  variant?: "default" | "avatar";
}

export function FileUploadDropzone({
  value,
  onChange,
  accept = {
    "application/pdf": [".pdf"],
    "image/jpeg": [".jpg", ".jpeg"],
    "image/png": [".png"],
  },
  maxSize = 5 * 1024 * 1024, // 5MB
  disabled = false,
  variant = "default",
}: FileUploadDropzoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onChange(acceptedFiles[0]);
      }
    },
    [onChange]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    accept,
    maxSize,
    multiple: false,
    disabled,
  });

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(null);
  };

  const isImage = value?.type.startsWith("image/");

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed p-6 transition-colors cursor-pointer flex flex-col items-center justify-center text-center hover:bg-muted/50",
          isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25",
          disabled && "opacity-50 cursor-not-allowed hover:bg-background",
          value && "border-solid border-border",
          variant === "avatar" ? "rounded-full aspect-square w-32 mx-auto p-0" : "rounded-lg"     
        )}
      >
        <input {...getInputProps()} />

        {value ? (
           variant === "avatar" ? (
             <div className="relative h-full w-full flex items-center justify-center overflow-hidden rounded-full">
                {isImage ? (
                   /* eslint-disable-next-line @next/next/no-img-element */
                   <img 
                      src={URL.createObjectURL(value)} 
                      alt="Preview" 
                      className="h-full w-full object-cover"
                      onLoad={(e) => URL.revokeObjectURL(e.currentTarget.src)}
                   />
                ) : (
                   <FileIcon className="h-8 w-8 text-muted-foreground" />
                )}
                
                {/* Overlay remove button for avatar */}
                <div onClick={removeFile} className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity hover:opacity-100">
                    <X className="h-6 w-6 text-white" />
                </div>
             </div>
           ) : (
            <div className="relative w-full flex items-center gap-4 p-2">
              <div className="h-12 w-12 rounded-md overflow-hidden bg-muted flex items-center justify-center border shrink-0">
                {isImage ? (
                  <div className="relative h-full w-full">
                      <FileIcon className="h-6 w-6 text-muted-foreground" />
                  </div>
                ) : (
                  <FileIcon className="h-6 w-6 text-muted-foreground" />
                )}
              </div>
              
              <div className="flex-1 text-left overflow-hidden">
                <p className="text-sm font-medium truncate">{value.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(value.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>

              <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={removeFile}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
           )
        ) : (
          <div className="flex flex-col items-center gap-2 py-4">
            <div className={cn("rounded-full bg-muted flex items-center justify-center mb-2", variant === "avatar" ? "h-12 w-12" : "h-10 w-10")}>
              <Upload className={cn("text-muted-foreground", variant === "avatar" ? "h-6 w-6" : "h-5 w-5")} />
            </div>
            {variant !== "avatar" && (
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  {isDragActive ? "Drop the file here" : "Click or drag to upload"}
                </p>
                <p className="text-xs text-muted-foreground">
                  PDF, JPG, or PNG (max 5MB)
                </p>
              </div>
            )}
             {variant === "avatar" && (
               <p className="text-xs text-muted-foreground px-2">Upload Photo</p>
            )}
          </div>
        )}
      </div>

      {fileRejections.length > 0 && (
        <p className="text-xs text-destructive mt-2">
          {fileRejections[0].errors[0].message}
        </p>
      )}
    </div>
  );
}

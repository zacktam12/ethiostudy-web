"use client";

import Image, { ImageProps } from "next/image";
import { cn, getFileUrl } from "@/lib/utils";

interface CourseImageProps extends Omit<ImageProps, 'src'> {
  src: string;
  fallbackSrc?: string;
  fallbackAlt?: string;
}

export function CourseImage({ 
  src, 
  alt, 
  className, 
  ...props 
}: CourseImageProps) {
  const imageUrl = getFileUrl(src);

  return (
    <Image
      {...props}
      src={imageUrl || "/img1.jpg"}
      alt={alt}
      className={cn("bg-muted", className)}
      unoptimized={true} // Bypass Next.js Image Optimization to valid direct loading
    />
  );
}

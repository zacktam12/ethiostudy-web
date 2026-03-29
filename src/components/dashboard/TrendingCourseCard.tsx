"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";

export interface TrendingCourse {
  id: string;
  slug: string;
  title: string;
  instructor: string;
  thumbnailUrl: string;
  rating: number;
  ratingCount: number;
  price: number;
  discountPrice: number;
  currency?: string;
  isPremium?: boolean;
  isBestseller?: boolean;
}

interface TrendingCourseCardProps {
  course: TrendingCourse;
}

export function TrendingCourseCard({ course }: TrendingCourseCardProps) {
  const currency = course.currency || "ETB";
  const hasDiscount = !!course.discountPrice && course.discountPrice < course.price;
  const mainPrice = hasDiscount ? course.discountPrice! : course.price;

  return (
    <Link href={`/courses/${course.slug}`} className="block h-full cursor-pointer group">
        <Card className="overflow-hidden flex flex-col h-full border-none shadow-none hover:shadow-lg transition-shadow bg-transparent">
        <div className="relative h-40 w-full rounded-lg overflow-hidden mb-2">
            <div className="h-full w-full transition-transform duration-300 group-hover:scale-105">
                <CourseImage
                src={course.thumbnailUrl}
                alt={course.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
            </div>
        </div>
        <CardContent className="flex flex-col flex-1 p-1 gap-1 h-full">
            <h3 className="font-bold text-base leading-tight text-gray-900 line-clamp-2 group-hover:text-primary transition-colors">{course.title}</h3>
            <p className="text-xs text-muted-foreground line-clamp-1">{course.instructor}</p>
            
            <div className="flex items-center gap-1">
                <span className="font-bold text-sm text-yellow-700">{course.rating}</span>
                <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                            key={star} 
                            className={`h-3 w-3 ${star <= Math.round(course.rating) ? "fill-yellow-500 text-yellow-500" : "text-gray-300"}`} 
                        />
                    ))}
                </div>
                <span className="text-xs text-muted-foreground">({course.ratingCount.toLocaleString()})</span>
            </div>
            
            <div className="flex items-center gap-x-2 gap-y-1 mt-1 flex-wrap">
                <span className="font-bold text-base">
                  {mainPrice === 0 ? "Free" : `${currency} ${mainPrice.toLocaleString()}`}
                </span>
                {hasDiscount && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-muted-foreground line-through decoration-muted-foreground/50">
                      {currency} {course.price.toLocaleString()}
                    </span>
                    <span className="text-[10px] font-bold text-destructive px-1.5 py-0.5 bg-destructive/10 rounded">
                      {Math.round(((course.price - course.discountPrice!) / course.price) * 100)}% off
                    </span>
                  </div>
                )}
            </div>
        </CardContent>
        <CardFooter className="p-1 pt-0 flex gap-2">
            {course.isPremium && (
                <Badge variant="default" className="bg-[#5A32A3] hover:bg-[#4a2687] text-white text-[10px] px-2 py-0.5 h-5 rounded-md font-semibold">
                    Premium
                </Badge>
            )}
            {course.isBestseller && (
                <Badge variant="secondary" className="bg-[#b4d4cf] text-[#1c4d47] hover:bg-[#a0c5bf] text-[10px] px-2 py-0.5 h-5 rounded-md font-semibold">
                    Bestseller
                </Badge>
            )}
        </CardFooter>
        </Card>
    </Link>
  );
}

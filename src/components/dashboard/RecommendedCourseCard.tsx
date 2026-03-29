"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";

export interface RecommendedCourse {
  id: string;
  slug: string;
  title: string;
  instructor: string;
  thumbnailUrl: string;
  rating: number;
  students: number;
  price: number;
}

interface RecommendedCourseCardProps {
  course: RecommendedCourse;
}

export function RecommendedCourseCard({ course }: RecommendedCourseCardProps) {
  return (
    <Link href={`/courses/${course.slug}`} className="block h-full group">
        <Card className="overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow">
        <div className="relative h-40 w-full overflow-hidden">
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
        <CardContent className="flex flex-col flex-1 p-3 gap-2">
            <h3 className="font-semibold text-sm line-clamp-2 leading-tight group-hover:text-primary transition-colors">{course.title}</h3>
            <p className="text-xs text-muted-foreground">{course.instructor}</p>
            
            <div className="flex items-center gap-1 mt-auto">
                <span className="font-bold text-sm text-foreground/80">{course.rating}</span>
                <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                            key={star} 
                            className={`h-3 w-3 ${star <= Math.round(course.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`} 
                        />
                    ))}
                </div>
                <span className="text-xs text-muted-foreground ml-1">({course.students})</span>
            </div>
            <div className="flex items-center justify-between mt-2">
                <span className="font-bold">{course.price === 0 ? "Free" : `$${course.price}`}</span>
                {/* Could add a 'View' button or similar here */}
            </div>
        </CardContent>
        </Card>
    </Link>
  );
}

"use client";

import { EnrolledCourse } from "@/features/my-learning/types";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CourseImage } from "@/components/ui/course-image";
import Link from "next/link";

import { useWishlist } from "@/features/wishlist/hooks/useWishlist";
import { Heart, PlayCircle, Clock, CheckCircle } from "lucide-react";

interface EnrolledCourseListCardProps {
  course: EnrolledCourse;
}

export function EnrolledCourseListCard({ course }: EnrolledCourseListCardProps) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(course.id);
  const learnUrl = `/learn/${course.id}`;
  
  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // EnrolledCourse usually has enough data to be a valid course object for wishlist,
    // assuming types align or we map it. 
    // If not, we might need a mapper. For now, we cast or assume compatibility if ID exists.
    toggleWishlist(course as any); 
  };

  const progressColor = course.progress === 100 
    ? "bg-green-500" 
    : course.progress > 0 
    ? "bg-blue-500" 
    : "bg-gray-200";

  return (
    <Card className="p-4 hover:border-primary/50 transition-colors group">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Image */}
        <div className="relative w-full sm:w-48 aspect-video rounded-lg overflow-hidden bg-muted">
          <CourseImage
            src={course.thumbnailUrl}
            alt={course.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 300px"
          />
          <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center">
            <PlayCircle className="h-10 w-10 text-white opacity-0 hover:opacity-100 transition-opacity" />
          </div>

           {/* Wishlist Button */}
           <Button
            variant="secondary"
            size="icon"
            className="absolute top-2 right-2 h-7 w-7 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-all opacity-0 group-hover:opacity-100 scale-90 hover:scale-100"
            onClick={handleWishlistToggle}
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                isWishlisted ? "fill-red-500 text-red-500" : "text-muted-foreground"
              }`}
            />
            <span className="sr-only">Toggle Wishlist</span>
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${course.categoryColor || 'bg-primary/10 text-primary'}`}>
                    {course.category}
                  </span>
                  {course.progress === 100 && (
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-green-100 text-green-700">
                      Completed
                    </span>
                  )}
                </div>
                <Link href={`/courses/${course.id}`}>
                  <h3 className="font-semibold text-lg hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                </Link>
                <p className="text-sm text-muted-foreground">
                  By {course.instructor}
                </p>
              </div>
            </div>

            {/* Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{course.progress}% complete</span>
                <span className="text-muted-foreground">
                  {course.completedLessons}/{course.totalLessons} lessons
                </span>
              </div>
              <Progress 
                value={course.progress} 
                className="h-2"
                indicatorClassName={progressColor}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {course.currentLesson && (
                <>
                  <Clock className="h-4 w-4" />
                  <span>Next: {course.currentLesson}</span>
                </>
              )}
            </div>
            <Button asChild className="w-full sm:w-auto">
              <Link href={learnUrl}>
                {course.progress === 100 ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Review Course
                  </>
                ) : course.progress > 0 ? (
                  <>
                    <PlayCircle className="h-4 w-4 mr-2" />
                    Continue
                  </>
                ) : (
                  "Start Course"
                )}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
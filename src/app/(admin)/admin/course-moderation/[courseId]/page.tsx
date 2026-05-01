"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, Share2, MoreVertical, BookOpen, Clock, Loader2, FileText, Download } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import CurriculumAccordion from "@/app/(admin)/admin/course-moderation/components/CurriculumAccordion";
import ModerationPanel from "@/app/(admin)/admin/course-moderation/components/ModerationPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VideoPlayer from "@/features/learning/components/VideoPlayer";
import { useCourse } from "@/features/courses/hooks/useCourse";
import { getFileUrl } from "@/lib/utils";
import { useState, useEffect, use } from "react";

export default function CourseReviewPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const { data: course, isLoading, error } = useCourse(courseId);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [activeLesson, setActiveLesson] = useState<any | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  useEffect(() => {
    if (course && !activeVideoUrl) {
      setActiveVideoUrl(course.previewVideoUrl);
    }
  }, [course]);

  const handlePlayLesson = (videoUrl: string, lessonId: string) => {
    setActiveVideoUrl(videoUrl);
    setActiveLessonId(lessonId);
    
    // Find the lesson object to set as active
    const allLessons = course?.sections.flatMap(s => s.lessons) || [];
    const lesson = allLessons.find(l => l.id === lessonId);
    setActiveLesson(lesson);
    
    // Scroll to content preview
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[600px] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium">Loading course content for review...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[600px] gap-6 text-center">
        <div className="p-4 rounded-full bg-destructive/10 text-destructive">
          <ChevronLeft className="h-10 w-10" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Course Not Found</h2>
          <p className="text-muted-foreground">The course you are looking for might have been removed or you don't have access.</p>
        </div>
        <Link href="/admin/course-moderation">
          <Button variant="outline" className="gap-2">
            <ChevronLeft className="h-4 w-4" />
            Back to Moderation List
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto pb-12 sm:px-6">
      <div className="flex items-center gap-3 md:gap-4 mb-2">
        <Link href="/admin/course-moderation">
           <Button variant="ghost" size="icon" className="rounded-full bg-card shadow-sm h-9 w-9 md:h-10 md:w-10 border border-border shrink-0">
              <ChevronLeft className="h-4 w-4 md:h-5 md:w-5 text-foreground" />
           </Button>
        </Link>
        <span className="text-[10px] md:text-sm font-medium text-muted-foreground uppercase tracking-widest">Back to moderation</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Content Preview */}
        <div className="lg:col-span-2 space-y-8">
          {/* Course Summary Card */}
          <div className="bg-card rounded-2xl shadow-sm flex flex-col sm:flex-row gap-4 md:gap-6 relative border border-border/50 hover:shadow-md transition-all duration-300 group p-4 sm:p-0">
            <div className="h-40 sm:h-auto w-full sm:w-32 md:w-40 relative bg-gradient-to-br from-muted to-muted/50 rounded-xl overflow-hidden shadow-inner border border-border/50 shrink-0">
               {course.thumbnailUrl ? (
                  <img 
                    src={getFileUrl(course.thumbnailUrl)} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
               ) : (
                  <BookOpen className="h-10 w-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-muted-foreground/50" />
               )}
            </div>
            <div className="flex-1 min-w-0 sm:py-4">
               <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
                  <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20 uppercase text-[8px] md:text-[9px] font-bold tracking-widest px-2">
                    {course.category.name}
                  </Badge>
                  <Badge variant="outline" className="bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-200/50 dark:border-amber-800/50 uppercase text-[8px] md:text-[9px] font-bold tracking-widest px-2 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    {course.status === 'PENDING' ? 'Pending Review' : course.status}
                  </Badge>
               </div>
               <h1 className="text-xl md:text-2xl font-bold text-foreground mb-3 leading-tight tracking-tight">{course.title}</h1>
               <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs md:text-sm text-muted-foreground font-medium">
                  <div className="flex items-center gap-2 group/author cursor-pointer">
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[9px] md:text-[10px] font-bold text-primary">
                       {course.teacher.name.charAt(0)}
                    </div>
                    <span className="group-hover:text-foreground transition-colors truncate max-w-[100px] sm:max-w-none">{course.teacher.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-muted-foreground/50" />
                    <span>{course.sections.length} <span className="hidden sm:inline">Sections</span></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-muted-foreground/50" />
                    <span className="truncate max-w-[80px] sm:max-w-none">{course.totalDuration || 'No duration'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 ml-auto sm:ml-0">
                    <span className="text-base md:text-lg font-bold text-primary whitespace-nowrap">
                      {course.discountPrice && course.discountPrice < course.price ? (
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                          <span>{course.discountPrice} ETB</span>
                          <span className="text-[10px] md:text-xs text-muted-foreground line-through font-normal">{course.price} ETB</span>
                        </div>
                      ) : (
                        course.price === 0 ? 'Free' : `${course.price} ETB`
                      )}
                    </span>
                  </div>
                </div>
            </div>
            <div className="absolute top-4 right-4 md:top-6 md:right-6 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
               <Button variant="ghost" size="icon" className="h-7 w-7 md:h-8 md:w-8 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50">
                  <Share2 className="h-3.5 w-3.5" />
               </Button>
               <Button variant="ghost" size="icon" className="h-7 w-7 md:h-8 md:w-8 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50">
                  <MoreVertical className="h-3.5 w-3.5" />
               </Button>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl border border-border/10 bg-zinc-950">
             {activeVideoUrl ? (
                <VideoPlayer url={getFileUrl(activeVideoUrl)} />
             ) : (
                <div className="aspect-video bg-zinc-900 flex flex-col items-center justify-center text-zinc-500 gap-4">
                   <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center">
                      <FileText className="h-8 w-8 text-zinc-400" />
                   </div>
                   <p className="text-sm font-medium">Text-based Lesson (No video)</p>
                </div>
             )}
          </div>

          {/* Active Lesson Content (Article/Notes) */}
          {activeLesson && (
            <div className="bg-card rounded-2xl p-5 md:p-8 shadow-sm border border-border/50 animate-in fade-in slide-in-from-bottom-2 duration-500">
               <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                  <div className="space-y-1">
                    <h3 className="text-[10px] md:text-[11px] font-bold text-primary uppercase tracking-[0.2em]">Selected Lesson</h3>
                    <h2 className="text-lg md:text-xl font-bold text-foreground leading-tight">{activeLesson.title}</h2>
                  </div>
                  <Badge variant="outline" className={`${activeLesson.videoUrl ? 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'} text-[9px] md:text-[10px] font-bold px-2.5 h-6 self-start sm:self-auto`}>
                    {activeLesson.videoUrl ? 'VIDEO LESSON' : 'ARTICLE LESSON'}
                  </Badge>
               </div>
               
               {activeLesson.description && (
                 <div className="prose prose-xs sm:prose-sm dark:prose-invert max-w-none">
                    <div className="text-sm md:text-base text-foreground/80 leading-relaxed whitespace-pre-line border-l-2 border-primary/20 pl-4 md:pl-6 py-1">
                       {activeLesson.description}
                    </div>
                 </div>
               )}

               {activeLesson.resources && activeLesson.resources.length > 0 && (
                 <div className="mt-8 pt-8 border-t border-border/50">
                    <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
                       <Download className="h-3.5 w-3.5" />
                       Lesson Resources ({activeLesson.resources.length})
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                       {activeLesson.resources.map((res: any) => (
                          <a 
                            key={res.id} 
                            href={getFileUrl(res.fileUrl || res.url || "")} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center p-3 rounded-xl border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                          >
                             <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                <Download className="h-4 w-4" />
                             </div>
                             <div className="ml-3 min-w-0">
                                <p className="text-xs font-bold text-foreground truncate group-hover:text-primary transition-colors">{res.title}</p>
                                <p className="text-[9px] text-muted-foreground uppercase font-medium">{res.fileType || res.type || 'Resource'}</p>
                             </div>
                          </a>
                       ))}
                    </div>
                 </div>
               )}
            </div>
          )}

          {/* Tabs Content */}
          <div className="bg-card rounded-2xl shadow-sm overflow-hidden border border-border">
            <Tabs defaultValue="curriculum">
              <TabsList className="w-full justify-start h-14 md:h-16 bg-muted/30 border-b border-border rounded-none px-4 md:px-6 gap-6 md:gap-8 overflow-x-auto no-scrollbar">
                <TabsTrigger value="curriculum" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none font-bold text-muted-foreground data-[state=active]:text-primary px-0 text-xs md:text-sm">Curriculum</TabsTrigger>
                <TabsTrigger value="details" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none font-bold text-muted-foreground data-[state=active]:text-primary px-0 text-xs md:text-sm">Course Details</TabsTrigger>
              </TabsList>
              <TabsContent value="curriculum" className="p-6">
                 <CurriculumAccordion 
                   modules={course.sections} 
                   onPlayLesson={handlePlayLesson}
                   activeLessonId={activeLessonId}
                 />
              </TabsContent>
              <TabsContent value="details" className="p-8 space-y-10">
                 <div className="space-y-4">
                    <h3 className="text-[11px] font-bold text-primary uppercase tracking-[0.2em]">About this course</h3>
                    <p className="text-foreground/80 leading-relaxed text-sm whitespace-pre-line max-w-3xl">
                       {course.description || course.shortDescription}
                    </p>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                       <h3 className="text-[11px] font-bold text-primary uppercase tracking-[0.2em]">What you'll learn</h3>
                       <div className="grid grid-cols-1 gap-3">
                          {course.learningOutcomes?.map((obj, i) => (
                             <div key={i} className="flex items-start gap-3">
                                <div className="mt-1 w-4 h-4 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                </div>
                                <span className="text-sm text-foreground/70 leading-snug">{obj}</span>
                             </div>
                          ))}
                       </div>
                    </div>
                    
                    <div className="space-y-4">
                       <h3 className="text-[11px] font-bold text-primary uppercase tracking-[0.2em]">Requirements</h3>
                       <div className="grid grid-cols-1 gap-3">
                          {course.requirements?.map((req, i) => (
                             <div key={i} className="flex items-start gap-3">
                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-muted-foreground/30 shrink-0" />
                                <span className="text-sm text-foreground/70 leading-snug">{req}</span>
                             </div>
                          ))}
                       </div>
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-border/50">
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Skill Level</p>
                       <p className="text-sm font-bold text-foreground">{course.educationalLevel}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Grade</p>
                       <p className="text-sm font-bold text-foreground">{course.gradeLevel}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Enrolled</p>
                       <p className="text-sm font-bold text-foreground">{course.totalEnrollments?.toLocaleString()} students</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Price</p>
                       <div className="text-sm font-bold text-primary">
                          {course.discountPrice && course.discountPrice < course.price ? (
                             <div className="flex flex-col">
                                <span>{course.discountPrice} ETB</span>
                                <span className="text-[10px] text-muted-foreground line-through font-normal">{course.price} ETB</span>
                             </div>
                          ) : (
                             course.price === 0 ? 'Free' : `${course.price} ETB`
                          )}
                       </div>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Last Updated</p>
                       <p className="text-sm font-bold text-foreground text-xs">{new Date(course.publishedAt).toLocaleDateString()}</p>
                    </div>
                 </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Right Column - Moderation Panel */}
        <div className="space-y-8">
           <ModerationPanel courseId={course.id} currentStatus={course.status.toLowerCase()} />
        </div>
      </div>
    </div>
  );
}

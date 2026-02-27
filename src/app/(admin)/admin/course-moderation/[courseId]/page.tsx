"use client";

import { detailMockCourse } from "../mockData";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Share2, MoreVertical, BookOpen, Clock } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import CurriculumAccordion from "@/app/(admin)/admin/course-moderation/components/CurriculumAccordion";
import ModerationPanel from "@/app/(admin)/admin/course-moderation/components/ModerationPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VideoPlayer from "@/features/learning/components/VideoPlayer";

export default function CourseReviewPage({ params }: { params: { courseId: string } }) {
  // In a real app, we'd fetch by params.courseId
  const course = detailMockCourse;

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-2">
        <Link href="/admin/course-moderation">
           <Button variant="ghost" size="icon" className="rounded-full bg-card shadow-sm h-10 w-10 border border-border">
              <ChevronLeft className="h-5 w-5 text-foreground" />
           </Button>
        </Link>
        <span className="text-sm font-medium text-muted-foreground tracking-wider">Back to moderation</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Content Preview */}
        <div className="lg:col-span-2 space-y-8">
          {/* Course Summary Card */}
          <div className="bg-card rounded-2xl shadow-sm flex flex-col md:flex-row gap-6 relative border border-border/50 hover:shadow-md transition-all duration-300 group">
            <div className="h-32 relative bg-gradient-to-br from-muted to-muted/50 rounded-xl overflow-hidden shadow-inner border border-border/50 shrink-0">
               {course.thumbnail ? (
                  <img src="/course1.jpg" alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
               ) : (
                  <BookOpen className="h-10 w-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-muted-foreground/50" />
               )}
            </div>
            <div className="flex-1 min-w-0 py-4">
               <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant="secondary" className="bg-orange-100/50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400 border border-orange-200/50 dark:border-orange-800/50 uppercase text-[9px] font-bold tracking-widest px-2">
                    {course.category}
                  </Badge>
                  <Badge variant="outline" className="bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-200/50 dark:border-amber-800/50 uppercase text-[9px] font-bold tracking-widest px-2 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    Pending Review
                  </Badge>
               </div>
               <h1 className="text-2xl font-bold text-foreground mb-3 leading-tight tracking-tight">{course.title}</h1>
               <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground font-medium">
                  <div className="flex items-center gap-2 group/author cursor-pointer">
                    <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                       {course.instructor.name.charAt(0)}
                    </div>
                    <span className="group-hover:text-foreground transition-colors">{course.instructor.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                       
                          <BookOpen className="h-2.5 w-2.5 m-auto text-muted-foreground/50" />
                       
                    <span>{course.sectionsCount} Sections</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                   
                          <Clock className="h-2.5 w-2.5 m-auto text-muted-foreground/50" />
                      
                    <span>{course.duration}</span>
                  </div>
               </div>
            </div>
            <div className="absolute top-6 right-6 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
               <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50">
                  <Share2 className="h-4 w-4" />
               </Button>
               <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/50">
                  <MoreVertical className="h-4 w-4" />
               </Button>
            </div>
          </div>

          {/* Video Preview - Using Custom VideoPlayer */}
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-border/10 bg-zinc-950">
             <VideoPlayer url={course.videoUrl || ""} />
          </div>

          {/* Tabs Content */}
          <div className="bg-card rounded-2xl shadow-sm overflow-hidden border border-border">
            <Tabs defaultValue="curriculum">
              <TabsList className="w-full justify-start h-16 bg-muted/30 border-b border-border rounded-none px-6 gap-8">
                <TabsTrigger value="curriculum" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none font-bold text-muted-foreground data-[state=active]:text-orange-600 px-0">Curriculum</TabsTrigger>
                <TabsTrigger value="details" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none font-bold text-muted-foreground data-[state=active]:text-orange-600 px-0">Course Details</TabsTrigger>
                <TabsTrigger value="resources" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none font-bold text-muted-foreground data-[state=active]:text-orange-600 px-0">Resources (8)</TabsTrigger>
              </TabsList>
              <TabsContent value="curriculum" className="p-6">
                 <CurriculumAccordion modules={course.modules} />
              </TabsContent>
              <TabsContent value="details" className="p-8 space-y-10">
                 <div className="space-y-4">
                    <h3 className="text-[11px] font-bold text-primary uppercase tracking-[0.2em]">About this course</h3>
                    <p className="text-foreground/80 leading-relaxed text-sm whitespace-pre-line max-w-3xl">
                       {course.description}
                    </p>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                       <h3 className="text-[11px] font-bold text-primary uppercase tracking-[0.2em]">What you'll learn</h3>
                       <div className="grid grid-cols-1 gap-3">
                          {course.objectives?.map((obj, i) => (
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
                       <p className="text-sm font-bold text-foreground">{course.level}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Language</p>
                       <p className="text-sm font-bold text-foreground">{course.language}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Enrolled</p>
                       <p className="text-sm font-bold text-foreground">{course.totalStudents?.toLocaleString()} students</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Last Updated</p>
                       <p className="text-sm font-bold text-foreground">{course.lastUpdated}</p>
                    </div>
                 </div>
              </TabsContent>
              <TabsContent value="resources" className="p-10 text-center text-muted-foreground italic">
                 Resource list goes here...
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Right Column - Moderation Panel */}
        <div className="space-y-8">
           <ModerationPanel />
        </div>
      </div>
    </div>
  );
}

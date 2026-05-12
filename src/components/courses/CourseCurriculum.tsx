"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlayCircle, FileText, HelpCircle, Lock, MonitorPlay } from "lucide-react";
import { Section } from "@/features/courses/types";
import { Button } from "@/components/ui/button";

interface CourseCurriculumProps {
  curriculum: Section[];
  onPreview: (videoUrl: string, title: string) => void;
}

export function CourseCurriculum({ curriculum, onPreview }: CourseCurriculumProps) {
  if (!curriculum || curriculum.length === 0) return null;

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const remMinutes = minutes % 60;
    if (hours > 0) return `${hours}h ${remMinutes}m`;
    return `${minutes}m`;
  };

  const getSectionDuration = (section: Section) => {
    const totalMins = section.lessons?.reduce((acc, lecture) => acc + (Number(lecture.duration) || 0), 0) || 0;
    const hours = Math.floor(totalMins / 60);
    const remMinutes = totalMins % 60;
    if (hours > 0) return `${hours}h ${remMinutes}m`;
    return `${totalMins}m`;
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Course Content</h2>
      <p className="text-muted-foreground text-sm">
        {curriculum.length} sections • {curriculum.reduce((acc, sec) => acc + (sec.lessons?.length || 0), 0)} lectures
      </p>

      <Accordion type="multiple" defaultValue={[curriculum[0]?.id]} className="w-full border rounded-lg">
        {curriculum.map((section) => (
          <AccordionItem key={section.id} value={section.id} className="bg-muted/50 border-b last:border-0 px-2">
            <AccordionTrigger className="hover:no-underline hover:bg-accent/50 px-4 py-3 text-foreground">
              <span className="font-semibold text-left">{section.title}</span>
              <span className="text-xs text-muted-foreground ml-auto pr-4">{getSectionDuration(section)}</span>
            </AccordionTrigger>
            <AccordionContent className="bg-background p-0">
               {section.lessons && section.lessons.map((lecture) => (
                 <div key={lecture.id} className="flex items-center justify-between p-4 border-b last:border-0 hover:bg-accent/50 transition-colors group">
                    <div className="flex items-center gap-3">
                        <PlayCircle className="h-4 w-4 text-muted-foreground" /> 
                        
                        <div className="flex flex-col">
                            <span className={`text-sm ${lecture.isPreview ? 'text-primary font-medium' : 'text-foreground'}`}>
                                {lecture.title}
                            </span>
                            {lecture.isPreview && (
                                <span className="text-[10px] text-primary hidden sm:inline-block">Free Preview</span>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {lecture.isPreview ? (
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 text-primary hover:text-primary hover:bg-primary/10"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if(lecture.videoUrl) onPreview(lecture.videoUrl, lecture.title);
                                }}
                            >
                                <MonitorPlay className="h-4 w-4 mr-2" />
                                <span className="hidden sm:inline">Preview</span>
                            </Button>
                        ) : (
                            <Lock className="h-4 w-4 text-muted-foreground/50" />
                        )}
                        <span className="text-xs text-muted-foreground w-12 text-right">{lecture.duration} m</span>
                    </div>
                 </div>
               ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

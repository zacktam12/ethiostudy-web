"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PlayCircle, FileText, HelpCircle } from "lucide-react";
import { CurriculumSection } from "@/lib/mock-courses";

export function CourseCurriculum({ curriculum }: { curriculum: CurriculumSection[] }) {
  if (!curriculum || curriculum.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Course Content</h2>
      <p className="text-muted-foreground text-sm">
        {curriculum.length} sections • {curriculum.reduce((acc, sec) => acc + sec.lectures.length, 0)} lectures
      </p>

      <Accordion type="multiple" defaultValue={[curriculum[0]?.id]} className="w-full border rounded-lg">
        {curriculum.map((section) => (
          <AccordionItem key={section.id} value={section.id} className="bg-slate-50 dark:bg-slate-900 border-b last:border-0 px-2">
            <AccordionTrigger className="hover:no-underline hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-3">
              <span className="font-semibold text-left">{section.title}</span>
            </AccordionTrigger>
            <AccordionContent className="bg-white dark:bg-black p-0">
               {section.lectures.map((lecture) => (
                 <div key={lecture.id} className="flex items-center justify-between p-4 border-b last:border-0 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                    <div className="flex items-center gap-3">
                        {lecture.type === 'video' && <PlayCircle className="h-4 w-4 text-muted-foreground" />}
                        {lecture.type === 'assignment' && <FileText className="h-4 w-4 text-muted-foreground" />}
                        {lecture.type === 'quiz' && <HelpCircle className="h-4 w-4 text-muted-foreground" />}
                        <span className="text-sm">{lecture.title}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{lecture.duration}</span>
                 </div>
               ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

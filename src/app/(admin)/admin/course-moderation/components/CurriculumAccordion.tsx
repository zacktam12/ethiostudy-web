import { BookOpen, PlayCircle, FileText, HelpCircle, Download } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section } from "@/features/courses/types";
import { Badge } from "@/components/ui/badge";

interface CurriculumAccordionProps {
  modules: Section[];
  onPlayLesson?: (videoUrl: string, lessonId: string) => void;
  activeLessonId?: string | null;
}

export default function CurriculumAccordion({ modules, onPlayLesson, activeLessonId }: CurriculumAccordionProps) {
  return (
    <div className="space-y-4">
      <Accordion type="single" collapsible className="w-full space-y-3 border-none">
        {modules.map((module) => (
          <AccordionItem key={module.id} value={module.id} className="bg-muted/30 rounded-2xl border border-border px-4 overflow-hidden shadow-sm">
             <AccordionTrigger className="hover:no-underline py-5 group">
                <div className="flex items-center gap-4 text-left">
                   <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground group-data-[state=open]:bg-primary/10 group-data-[state=open]:text-primary transition-colors">
                      <BookOpen className="h-5 w-5" />
                   </div>
                   <div>
                      <h3 className="text-sm font-bold text-foreground leading-tight">{module.title}</h3>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold mt-1 tracking-wider">
                        {module.lessons?.length || 0} Lessons • {module.duration || '0m'}
                      </p>
                   </div>
                </div>
             </AccordionTrigger>
             <AccordionContent className="pb-4 space-y-2">
                {module.lessons?.map((lesson) => (
                  <div 
                    key={lesson.id} 
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer group/lesson ${
                      activeLessonId === lesson.id 
                        ? "bg-primary/10 border-primary/30 shadow-sm" 
                        : "bg-card border-border hover:border-primary/20 hover:bg-muted/30"
                    }`}
                    onClick={() => {
                      if (lesson.videoUrl && onPlayLesson) {
                        onPlayLesson(lesson.videoUrl, lesson.id);
                      }
                    }}
                  >
                     <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-full transition-colors ${
                          activeLessonId === lesson.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground group-hover/lesson:bg-primary/20 group-hover/lesson:text-primary"
                        }`}>
                           <PlayCircle className="h-4 w-4" />
                        </div>
                        <span className={`text-sm font-bold transition-colors ${
                          activeLessonId === lesson.id ? "text-primary" : "text-muted-foreground/80 group-hover/lesson:text-foreground"
                        }`}>
                           {lesson.title}
                        </span>
                     </div>
                     <div className="flex items-center gap-3">
                        {lesson.isPreview ? (
                           <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[8px] font-bold tracking-tighter px-1.5 h-4">FREE</Badge>
                        ) : (
                           <div className="p-1 rounded-full opacity-0 group-hover/lesson:opacity-100 transition-opacity">
                              <PlayCircle className="h-3.5 w-3.5 text-primary" />
                           </div>
                        )}
                        <span className="text-[10px] font-bold text-muted-foreground/60">{lesson.duration}m</span>
                     </div>
                  </div>
                ))}
                {module.quiz && (
                  <div className="flex items-center justify-between p-3 rounded-xl border bg-primary/5 border-primary/20">
                     <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-full bg-primary/10 text-primary">
                           <HelpCircle className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-bold text-foreground">
                           {module.quiz.title}
                        </span>
                     </div>
                     <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-[9px] uppercase font-bold px-2">QUIZ</Badge>
                  </div>
                )}
             </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

import { BookOpen, PlayCircle, FileText, HelpCircle, Download } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CourseModule } from "../mockData";
import { Badge } from "@/components/ui/badge";

interface CurriculumAccordionProps {
  modules: CourseModule[];
}

export default function CurriculumAccordion({ modules }: CurriculumAccordionProps) {
  return (
    <div className="space-y-4">
      <Accordion type="single" collapsible className="w-full space-y-3 border-none">
        {modules.map((module) => (
          <AccordionItem key={module.id} value={module.id} className="bg-muted/30 rounded-2xl border border-border px-4 overflow-hidden shadow-sm">
             <AccordionTrigger className="hover:no-underline py-5 group">
                <div className="flex items-center gap-4 text-left">
                   <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground group-data-[state=open]:bg-orange-500/10 group-data-[state=open]:text-orange-600 transition-colors">
                      <BookOpen className="h-5 w-5" />
                   </div>
                   <div>
                      <h3 className="text-sm font-bold text-foreground leading-tight">{module.title}</h3>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold mt-1 tracking-wider">{module.lessons.length} Lessons • 45m Total</p>
                   </div>
                </div>
             </AccordionTrigger>
             <AccordionContent className="pb-4 space-y-2">
                {module.lessons.map((lesson) => (
                  <div key={lesson.id} className={`flex items-center justify-between p-3 rounded-xl border ${lesson.isPlaying ? 'bg-orange-500/10 border-orange-500/30 shadow-sm' : 'bg-card border-border'}`}>
                     <div className="flex items-center gap-3">
                        {lesson.type === 'video' ? (
                           <div className={`p-1.5 rounded-full ${lesson.isPlaying ? 'bg-orange-500/20 text-orange-600' : 'bg-muted text-muted-foreground'}`}>
                              <PlayCircle className="h-4 w-4" />
                           </div>
                        ) : lesson.type === 'quiz' ? (
                           <div className="p-1.5 rounded-full bg-muted text-muted-foreground">
                              <HelpCircle className="h-4 w-4" />
                           </div>
                        ) : (
                           <div className="p-1.5 rounded-full bg-muted text-muted-foreground">
                              <FileText className="h-4 w-4" />
                           </div>
                        )}
                        <span className={`text-sm font-bold ${lesson.isPlaying ? 'text-foreground' : 'text-muted-foreground/80'}`}>
                           {lesson.title} {lesson.isPlaying && <span className="text-orange-500 font-medium ml-1">(Currently Previewing)</span>}
                        </span>
                     </div>
                     <div className="flex items-center gap-3">
                        {lesson.isPlaying ? (
                          <Badge className="bg-orange-500 hover:bg-orange-600 border-none text-[9px] uppercase font-bold py-0.5 px-2 tracking-wider shadow-sm">PLAYING</Badge>
                        ) : lesson.isPreviewable ? (
                           <span className="text-[10px] font-bold text-orange-500 uppercase cursor-pointer hover:underline tracking-widest">Preview</span>
                        ) : (
                           <div className="p-1 rounded-full hover:bg-muted transition-colors">
                              <Download className="h-3.5 w-3.5 text-muted-foreground" />
                           </div>
                        )}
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

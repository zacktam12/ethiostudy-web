import { BookOpen, PlayCircle, FileText, HelpCircle, Download } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section } from "@/features/courses/types";
import { Badge } from "@/components/ui/badge";
import { getFileUrl } from "@/lib/utils";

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
                  <div key={lesson.id} className="space-y-2">
                    <div 
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer group/lesson ${
                        activeLessonId === lesson.id 
                          ? "bg-primary/10 border-primary/30 shadow-sm" 
                          : "bg-card border-border hover:border-primary/20 hover:bg-muted/30"
                      }`}
                      onClick={() => {
                        if (onPlayLesson) {
                          onPlayLesson(lesson.videoUrl || "", lesson.id);
                        }
                      }}
                    >
                       <div className="flex items-center gap-3">
                          <div className={`p-1.5 rounded-full transition-colors ${
                            activeLessonId === lesson.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground group-hover/lesson:bg-primary/20 group-hover/lesson:text-primary"
                          }`}>
                            {lesson.videoUrl ? <PlayCircle className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                          </div>
                          <div className="flex flex-col">
                            <span className={`text-sm font-bold transition-colors ${
                              activeLessonId === lesson.id ? "text-primary" : "text-muted-foreground/80 group-hover/lesson:text-foreground"
                            }`}>
                               {lesson.title}
                            </span>
                            {lesson.description && !lesson.videoUrl && (
                              <span className="text-[10px] text-muted-foreground line-clamp-1">Article Content available</span>
                            )}
                          </div>
                       </div>
                       <div className="flex items-center gap-3">
                          {lesson.resources && lesson.resources.length > 0 && (
                            <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20 text-[8px] font-bold px-1.5 h-4 gap-1">
                              <Download className="h-2.5 w-2.5" />
                              {lesson.resources.length}
                            </Badge>
                          )}
                          {lesson.isPreview && (
                             <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[8px] font-bold tracking-tighter px-1.5 h-4">FREE</Badge>
                          )}
                          <span className="text-[10px] font-bold text-muted-foreground/60">{lesson.duration}m</span>
                       </div>
                    </div>

                    {/* Lesson Resources if Active */}
                    {activeLessonId === lesson.id && lesson.resources && lesson.resources.length > 0 && (
                      <div className="ml-11 p-3 bg-muted/20 rounded-xl border border-dashed border-border/50 space-y-2 mb-2 animate-in slide-in-from-top-1 duration-200">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5 mb-1">
                          <Download className="h-3 w-3" />
                          Attached Resources
                        </p>
                        <div className="grid grid-cols-1 gap-1.5">
                          {lesson.resources.map((res) => (
                            <a 
                              key={res.id} 
                              href={getFileUrl(res.fileUrl || res.url || "")} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-xs text-primary hover:underline flex items-center gap-2 group/res"
                            >
                               <div className="p-1 rounded bg-primary/5 group-hover/res:bg-primary/10 transition-colors">
                                 <Download className="h-3 w-3" />
                               </div>
                               <span className="truncate">{res.title}</span>
                               <span className="text-[9px] text-muted-foreground uppercase ml-auto">{res.fileType || res.type || 'file'}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {module.quiz && (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between p-3 rounded-xl border bg-primary/5 border-primary/20 group/quiz cursor-pointer hover:bg-primary/10 transition-colors">
                       <div className="flex items-center gap-3">
                          <div className="p-1.5 rounded-full bg-primary/10 text-primary">
                             <HelpCircle className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="text-sm font-bold text-foreground block">
                               {module.quiz.title}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-medium">
                               {module.quiz.questions.length} Questions • {module.quiz.passScore}% passing score
                            </span>
                          </div>
                       </div>
                       <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-[9px] uppercase font-bold px-2">QUIZ</Badge>
                    </div>
                    
                    {/* Simplified Quiz Questions Review for Moderators */}
                    <div className="ml-11 space-y-3 p-4 bg-card rounded-xl border border-border/50 shadow-inner">
                       <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1 flex items-center gap-2">
                          <HelpCircle className="h-3 w-3" />
                          Questions Preview
                       </p>
                       {module.quiz.questions.slice(0, 3).map((q, i) => (
                          <div key={q.id} className="space-y-1.5 pb-2 border-b border-border last:border-0 last:pb-0">
                             <p className="text-xs font-bold text-foreground">Q{i+1}: {q.question}</p>
                             <div className="grid grid-cols-2 gap-2">
                               {q.choices.map(choice => (
                                 <div key={choice.id} className={`text-[10px] p-1.5 rounded-md border ${choice.isCorrect ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 font-bold' : 'bg-muted/50 border-border text-muted-foreground'}`}>
                                   {choice.text}
                                 </div>
                               ))}
                             </div>
                          </div>
                       ))}
                       {module.quiz.questions.length > 3 && (
                         <p className="text-[10px] text-center text-muted-foreground italic pt-1">
                           + {module.quiz.questions.length - 3} more questions in this quiz
                         </p>
                       )}
                    </div>
                  </div>
                )}
             </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
